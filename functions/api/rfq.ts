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
 */

type Env = {
  LARK_WEBHOOK_URL?: string;
  LARK_APP_ID?: string;
  LARK_APP_SECRET?: string;
  LARK_BITABLE_APP_TOKEN?: string;
  LARK_BITABLE_TABLE_ID?: string;
  TURNSTILE_SECRET?: string;
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v: unknown, max = 2000): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot: real users never fill a hidden field.
  if (clean(body.company_website)) {
    return json({ ok: true, id: 'ignored' });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp, 60);
  const country = clean(body.country, 60);
  const product = clean(body.product, 160);
  const quantity = clean(body.quantity, 60);
  const message = clean(body.message, 3000);
  const source = clean(body.source, 300);
  const intent = clean(body.intent, 10);

  if (!name || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'invalid_name_or_email' }, 422);
  }

  const record = {
    name,
    email,
    whatsapp,
    country,
    product,
    quantity,
    message,
    source,
    intent,
    received_at: new Date().toISOString(),
    user_agent: request.headers.get('user-agent') ?? '',
    cf_country: request.headers.get('cf-ipcountry') ?? '',
  };

  // 1) 首选：飞书自定义机器人（无需应用凭证，最快落地）
  if (env.LARK_WEBHOOK_URL) {
    const text =
      `【新询盘】\n` +
      `姓名：${name}\n邮箱：${email}\nWhatsApp：${whatsapp || '-'}\n` +
      `国家：${country || '-'}\n产品：${product || '-'}\n数量：${quantity || '-'}\n` +
      `意图分：${intent || '-'}\n来源页：${source || '-'}\n留言：${message || '-'}`;

    const res = await fetch(env.LARK_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ msg_type: 'text', content: { text } }),
    });

    if (!res.ok) return json({ ok: false, error: 'notify_failed' }, 502);
    return json({ ok: true, channel: 'webhook' });
  }

  // 2) 可选：写入飞书多维表格
  if (env.LARK_APP_ID && env.LARK_APP_SECRET && env.LARK_BITABLE_APP_TOKEN && env.LARK_BITABLE_TABLE_ID) {
    const tokenRes = await fetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ app_id: env.LARK_APP_ID, app_secret: env.LARK_APP_SECRET }),
    });
    const tokenJson = (await tokenRes.json()) as { tenant_access_token?: string };
    if (!tokenJson.tenant_access_token) return json({ ok: false, error: 'lark_auth_failed' }, 502);

    const writeRes = await fetch(
      `https://open.feishu.cn/open-apis/bitable/v1/apps/${env.LARK_BITABLE_APP_TOKEN}/tables/${env.LARK_BITABLE_TABLE_ID}/records`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${tokenJson.tenant_access_token}`,
        },
        body: JSON.stringify({ fields: record }),
      }
    );
    if (!writeRes.ok) return json({ ok: false, error: 'bitable_write_failed' }, 502);
    return json({ ok: true, channel: 'bitable' });
  }

  // 没有配置任何落库通道时，明确报错，绝不假装成功
  return json({ ok: false, error: 'no_delivery_channel_configured' }, 500);
};

export const onRequestGet = () => json({ ok: false, error: 'method_not_allowed' }, 405);
