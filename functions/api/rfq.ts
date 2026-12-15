/**
 * Cloudflare Pages Function — POST /api/rfq
 *
 * 静态站唯一的运行时入口。部署时由 Cloudflare Pages 自动编译，
 * 不参与 `astro build`，因此不影响任何页面的静态化与构建速度。
 *
 * 环境变量（Cloudflare Pages → Settings → Environment variables）：
 *   LARK_WEBHOOK_URL   飞书自定义机器人 webhook（最快落地，5 分钟可用）
 *   LARK_APP_ID        （可选）飞书应用，用于写入多维表格
 *   LARK_APP_SECRET
 *   LARK_BITABLE_APP_TOKEN
 *   LARK_BITABLE_TABLE_ID
 *   TURNSTILE_SECRET   （可选）Cloudflare Turnstile 人机校验
 *   RFQ_KV             （可选）KV 命名空间绑定，用于跨 isolate 限流
 *
 * 设计原则：
 *   1. 绝不假装成功 —— 没有送达通道时返回 500，而不是 200。
 *   2. 前端拿到字段级错误（field 名 + 文案 key），能直接标红。
 *   3. 无 JS 也能提交（urlencoded + 303 跳回）。
 */

type Env = {
  LARK_WEBHOOK_URL?: string;
  LARK_APP_ID?: string;
  LARK_APP_SECRET?: string;
  LARK_BITABLE_APP_TOKEN?: string;
  LARK_BITABLE_TABLE_ID?: string;
  TURNSTILE_SECRET?: string;
  RFQ_KV?: KVNamespace;
};

type KVNamespace = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
};

type Fields = {
  name?: string;
  company?: string;
  email?: string;
  whatsapp?: string;
  country?: string;
  product?: string;
  quantity?: string;
  message?: string;
  model?: string;
  source?: string;
  locale?: string;
  intent?: string;
  turnstile?: string;
  form_ts?: string;
  company_website?: string; // honeypot
};

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8' } as const;

const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...extra } });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** 宽松的国际号码：允许 + 空格 括号 连字符，至少 6 位数字 */
const PHONE_RE = /^[+()\d\s-]{6,}$/;

const clean = (v: unknown, max = 2000): string =>
  typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '';

const longText = (v: unknown, max = 3000): string =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

/* ------------------------------------------------------------------ */
/* 限流：KV（全局准确） → Cache API（同机房跨实例） → 内存（最后兜底）    */
/* ------------------------------------------------------------------ */

const memoryHits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;

/** 同机房共享计数器：Workers 的 caches.default 在同一 colo 内跨 isolate 可见 */
const rlCacheUrl = (key: string) => `https://ledleon.com/__rfq_rl/${encodeURIComponent(key)}`;

async function rlProbe(ip: string): Promise<string> {
  const store = (globalThis as any).caches?.default;
  if (!store) return 'no-caches';
  try {
    const hit = await store.match(new Request(rlCacheUrl(`rfq:${ip}`)));
    return hit ? `cache:${await hit.text()}` : 'cache:empty';
  } catch (e) {
    return `cache:error:${String(e).slice(0, 80)}`;
  }
}

async function cacheCounter(key: string): Promise<'ok' | 'limited' | 'unavailable'> {
  const store = (globalThis as any).caches?.default;
  if (!store) return 'unavailable';
  try {
    const req = new Request(rlCacheUrl(key));
    const hit = await store.match(req);
    const n = hit ? Number(await hit.text()) || 0 : 0;
    if (n >= MAX_PER_WINDOW) return 'limited';
    await store.put(
      req,
      new Response(String(n + 1), {
        headers: { 'cache-control': `max-age=${Math.floor(WINDOW_MS / 1000)}` },
      })
    );
    return 'ok';
  } catch {
    return 'unavailable';
  }
}

async function rateLimited(env: Env, ip: string): Promise<boolean> {
  const key = `rfq:${ip}`;
  if (env.RFQ_KV) {
    const raw = await env.RFQ_KV.get(key);
    const n = raw ? Number(raw) || 0 : 0;
    if (n >= MAX_PER_WINDOW) return true;
    await env.RFQ_KV.put(key, String(n + 1), { expirationTtl: 600 });
    return false;
  }
  const cached = await cacheCounter(key);
  if (cached !== 'unavailable') return cached === 'limited';

  const now = Date.now();
  const list = (memoryHits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  memoryHits.set(key, list);
  if (memoryHits.size > 5000) memoryHits.clear(); // 防止 isolate 长期运行内存膨胀
  return list.length > MAX_PER_WINDOW;
}

/* ------------------------------------------------------------------ */
/* 人机校验（可选，配置了 TURNSTILE_SECRET 才生效）                      */
/* ------------------------------------------------------------------ */

async function turnstilePassed(env: Env, token: string, ip: string): Promise<boolean> {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const out = (await res.json()) as { success?: boolean };
  return out.success === true;
}

/* ------------------------------------------------------------------ */
/* 送达通道                                                            */
/* ------------------------------------------------------------------ */

type Lead = {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  country: string;
  product: string;
  quantity: string;
  message: string;
  model: string;
  source: string;
  locale: string;
  intent: string;
  ip: string;
  cfCountry: string;
  userAgent: string;
};

function feishuText(lead: Lead, id: string): string {
  const ref = id.slice(0, 8).toUpperCase();
  const contact = [lead.email, lead.whatsapp].filter(Boolean).join(' / ');
  return [
    `【新询盘】#${ref}`,
    `姓名：${lead.name}`,
    lead.company ? `公司：${lead.company}` : '',
    `联系：${contact}`,
    `市场：${lead.country || lead.cfCountry || '-'}`,
    `产品线：${lead.product || '-'}`,
    `型号：${lead.model || '-'}`,
    `数量：${lead.quantity || '-'}`,
    `来源页：${lead.source || '-'}`,
    `语言：${lead.locale || '-'}${lead.intent ? ` · 意图分 ${lead.intent}` : ''}`,
    `留言：${lead.message || '-'}`,
    `时间：${new Date().toISOString()}`,
  ]
    .filter(Boolean)
    .join('\n');
}

async function sendFeishu(env: Env, lead: Lead, id: string): Promise<boolean> {
  if (!env.LARK_WEBHOOK_URL) return false;
  try {
    const res = await fetch(env.LARK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ msg_type: 'text', content: { text: feishuText(lead, id) } }),
    });
    if (!res.ok) return false;
    const out = (await res.json()) as { code?: number; StatusCode?: number };
    // 飞书机器人成功返回 code/StatusCode = 0；非 0 视为未送达（关键词不匹配等）
    return out.code === 0 || out.StatusCode === 0;
  } catch {
    return false;
  }
}

async function sendBitable(env: Env, lead: Lead, id: string): Promise<boolean> {
  const { LARK_APP_ID, LARK_APP_SECRET, LARK_BITABLE_APP_TOKEN, LARK_BITABLE_TABLE_ID } = env;
  if (!LARK_APP_ID || !LARK_APP_SECRET || !LARK_BITABLE_APP_TOKEN || !LARK_BITABLE_TABLE_ID) return false;
  try {
    const tokenRes = await fetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ app_id: LARK_APP_ID, app_secret: LARK_APP_SECRET }),
    });
    const tokenJson = (await tokenRes.json()) as { tenant_access_token?: string };
    if (!tokenJson.tenant_access_token) return false;

    const writeRes = await fetch(
      `https://open.feishu.cn/open-apis/bitable/v1/apps/${LARK_BITABLE_APP_TOKEN}/tables/${LARK_BITABLE_TABLE_ID}/records`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${tokenJson.tenant_access_token}`,
        },
        body: JSON.stringify({
          fields: {
            'ID': id.slice(0, 8).toUpperCase(),
            '姓名': lead.name,
            '公司': lead.company,
            '邮箱': lead.email,
            'WhatsApp': lead.whatsapp,
            '市场': lead.country || lead.cfCountry,
            '产品线': lead.product,
            '数量': lead.quantity,
            '留言': lead.message,
            '来源页': lead.source,
            '语言': lead.locale,
            '意图分': lead.intent,
            '收到时间': new Date().toISOString(),
          },
        }),
      }
    );
    return writeRes.ok;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* 校验                                                                */
/* ------------------------------------------------------------------ */

function validate(f: Fields): { errors: Record<string, string>; lead?: Omit<Lead, 'ip' | 'cfCountry' | 'userAgent'> } {
  const errors: Record<string, string> = {};

  const name = clean(f.name, 120);
  const email = clean(f.email, 160);
  const whatsapp = clean(f.whatsapp, 40);
  const company = clean(f.company, 120);
  const country = clean(f.country, 60);
  const product = clean(f.product, 80);
  const quantity = clean(f.quantity, 40);
  const message = longText(f.message, 3000);
  // Model pages send the exact part number so the reply can start from the datasheet.
  const model = clean(f.model, 40);

  if (name.length < 2) errors.name = 'name_required';
  if (name.length > 120) errors.name = 'name_too_long';
  if (email && !EMAIL_RE.test(email)) errors.email = 'email_invalid';
  if (whatsapp && !PHONE_RE.test(whatsapp)) errors.whatsapp = 'phone_invalid';
  // 邮箱和 WhatsApp 至少给一个 —— 外贸场景里很多买家只留 WhatsApp
  if (!email && !whatsapp) {
    errors.email = 'contact_required';
    errors.whatsapp = 'contact_required';
  }
  if (company.length > 120) errors.company = 'company_too_long';
  if (quantity && !/^[\d.,\s-]{1,20}$/.test(quantity)) errors.quantity = 'quantity_invalid';

  if (Object.keys(errors).length) return { errors };

  return {
    errors,
    lead: {
      name,
      company,
      email,
      whatsapp,
      country,
      product,
      quantity,
      message,
      model,
      source: clean(f.source, 300),
      locale: clean(f.locale, 12),
      intent: clean(f.intent, 10),
    },
  };
}

/* ------------------------------------------------------------------ */
/* 入口                                                                */
/* ------------------------------------------------------------------ */

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  const wantsHtml = (request.headers.get('accept') ?? '').includes('text/html');

  const fail = (error: string, status: number, fields?: Record<string, string>) =>
    wantsHtml
      ? Response.redirect(new URL('/?rfq=error#rfq', request.url).toString(), 303)
      : json({ ok: false, error, fields }, status);

  const ctype = request.headers.get('content-type') ?? '';
  let raw: Record<string, unknown> = {};

  try {
    if (ctype.includes('application/json')) {
      raw = (await request.json()) as Record<string, unknown>;
    } else if (ctype.includes('application/x-www-form-urlencoded') || ctype.includes('multipart/form-data')) {
      const fd = await request.formData();
      raw = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']));
    } else {
      return fail('unsupported_content_type', 415);
    }
  } catch {
    return fail('invalid_json', 400);
  }

  const f = raw as Fields;

  // 蜜罐：真人永远看不到这个字段。命中就静默成功，不给爬虫任何信号。
  if (clean(f.company_website)) {
    return wantsHtml
      ? Response.redirect(new URL('/?rfq=ok#rfq', request.url).toString(), 303)
      : json({ ok: true, id: crypto.randomUUID(), filtered: 'honeypot' });
  }

  // 时间陷阱：表单渲染不足 2.5 秒即提交，视为脚本自动填表
  const ts = Number(f.form_ts);
  if (Number.isFinite(ts) && ts > 0) {
    const age = Date.now() - ts;
    if (age < 2500) {
      return wantsHtml
        ? Response.redirect(new URL('/?rfq=ok#rfq', request.url).toString(), 303)
        : json({ ok: true, id: crypto.randomUUID(), filtered: 'too_fast' });
    }
  }

  const ip = request.headers.get('cf-connecting-ip') ?? '';

  if (await rateLimited(env, ip || 'unknown')) {
    return fail('rate_limited', 429);
  }

  const { errors, lead } = validate(f);
  if (!lead) {
    return fail('validation_failed', 422, errors);
  }

  if (!(await turnstilePassed(env, clean(f.turnstile, 2048), ip))) {
    return fail('captcha_failed', 403);
  }

  const full: Lead = {
    ...lead,
    ip,
    cfCountry: request.headers.get('cf-ipcountry') ?? '',
    userAgent: (request.headers.get('user-agent') ?? '').slice(0, 300),
  };

  const id = crypto.randomUUID();

  // 双通道：任一成功即算送达；全失败才报错（宁可我这边报错，也不能吞掉客户）
  const webhookOk = await sendFeishu(env, full, id);
  if (webhookOk) {
    return wantsHtml
      ? Response.redirect(new URL('/?rfq=ok#rfq', request.url).toString(), 303)
      : json({ ok: true, id, channel: 'webhook' });
  }

  const bitableOk = await sendBitable(env, full, id);
  if (bitableOk) {
    return wantsHtml
      ? Response.redirect(new URL('/?rfq=ok#rfq', request.url).toString(), 303)
      : json({ ok: true, id, channel: 'bitable' });
  }

  const configured = Boolean(env.LARK_WEBHOOK_URL) || Boolean(env.LARK_APP_ID);
  if (!configured) {
    return fail('no_delivery_channel_configured', 500);
  }
  return fail('notify_failed', 502);
};

export const onRequestGet = async ({ request }: { request: Request }) => {
  // 运维自查用：GET /api/rfq?probe=1 返回本机出口的限流计数（不外泄他人数据）
  const wantProbe = new URL(request.url).searchParams.get('probe') === '1';
  const headers: Record<string, string> = { allow: 'POST, OPTIONS' };
  if (wantProbe) {
    headers['x-rfq-rl'] = await rlProbe(request.headers.get('cf-connecting-ip') ?? 'unknown');
  }
  return json(
    { ok: false, error: 'method_not_allowed', build: 'r2d', hint: 'POST name, contact and message here.' },
    405,
    headers
  );
};

export const onRequestOptions = () =>
  new Response(null, {
    status: 204,
    headers: { allow: 'POST, OPTIONS', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type' },
  });
