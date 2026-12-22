/**
 * nav-shots.mjs — header / mega-menu regression harness with real pixels.
 *
 * The in-app preview tab does not composite frames (rAF never fires), so hover
 * transitions and paint can only be trusted in a real browser. This script drives
 * headless Chrome over raw CDP, measures the panel, exercises hover / click /
 * Escape / drawer / RTL paths, and writes PNGs for visual review.
 *
 * Usage:  node tools/nav-shots.mjs [outDir] [baseUrl]
 *   outDir  default ../_qa_shots
 *   baseUrl default http://localhost:4322
 */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT = path.resolve(process.argv[2] || path.join(HERE, '..', '..', '_qa_shots'));
const BASE = (process.argv[3] || 'http://localhost:4322').replace(/\/$/, '');
const PORT = 9339;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync(OUT, { recursive: true });
const profile = mkdtempSync(path.join(tmpdir(), 'ledleon-shot-'));

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--force-device-scale-factor=1',
    'about:blank',
  ],
  { stdio: 'ignore', detached: false }
);

async function targetWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('chrome devtools endpoint not ready');
}

class Session {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg.method);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`timeout ${method}`));
        }
      }, 30000);
    });
  }
  async goto(url) {
    this.events.length = 0;
    await this.send('Page.navigate', { url });
    for (let i = 0; i < 100; i++) {
      await sleep(100);
      if (this.events.includes('Page.loadEventFired')) break;
    }
    await sleep(250);
  }
  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression: `(() => { ${expression} })()`,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.text + ' ' + (res.exceptionDetails.exception?.description || ''));
    return res.result.value;
  }
  async viewport(width, height, { mobile = false, dsf = 1 } = {}) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: dsf,
      mobile,
      screenWidth: width,
      screenHeight: height,
    });
    await sleep(150);
  }
  async move(x, y) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none', buttons: 0, clickCount: 0 });
  }
  async click(x, y) {
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await sleep(60);
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
  }
  async key(key, code = key) {
    await this.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: key === 'Escape' ? 27 : 0 });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: key === 'Escape' ? 27 : 0 });
  }
  async shot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const file = path.join(OUT, name);
    writeFileSync(file, Buffer.from(data, 'base64'));
    return file;
  }
}

const PROBE = `
  const mega = document.getElementById('products-mega');
  const trig = document.getElementById('products-trigger');
  const li = trig.parentElement;
  const cs = getComputedStyle(mega);
  const r = mega.getBoundingClientRect();
  const tr = trig.getBoundingClientRect();
  const doc = document.documentElement;
  return {
    isOpen: li.classList.contains('is-open'),
    hovered: li.matches(':hover'),
    visible: cs.visibility === 'visible' && Number(cs.opacity) > 0.9,
    opacity: Number(cs.opacity),
    panel: { top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) },
    trigger: { cx: Math.round(tr.x + tr.width / 2), cy: Math.round(tr.y + tr.height / 2), right: Math.round(tr.right), bottom: Math.round(tr.bottom), h: Math.round(tr.height) },
    headerBottom: Math.round(document.querySelector('.site-header').getBoundingClientRect().height),
    overflowX: doc.scrollWidth - doc.clientWidth,
    dir: doc.dir
  };
`;

const results = [];
const record = (name, ok, detail) => {
  results.push({ case: name, ok, ...detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  ${JSON.stringify(detail)}`);
};

const ws = new WebSocket(await targetWs());
await new Promise((res, rej) => {
  ws.addEventListener('open', res, { once: true });
  ws.addEventListener('error', rej, { once: true });
});
const page = new Session(ws);
await page.send('Page.enable');
await page.send('Runtime.enable');
await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

try {
  /* ---- 1. desktop: hover opens, crossing the gap keeps it open ---- */
  await page.viewport(1440, 900);
  await page.goto(`${BASE}/products/`);
  const base = await page.evaluate(PROBE);
  record('desktop closed by default', !base.visible, { visible: base.visible });

  await page.move(base.trigger.cx, base.trigger.cy);
  await sleep(400);
  const hoveredLabel = await page.evaluate(PROBE);
  record('hover label opens panel', hoveredLabel.visible && hoveredLabel.isOpen, {
    top: hoveredLabel.panel.top,
    headerBottom: hoveredLabel.headerBottom,
    w: hoveredLabel.panel.w,
    h: hoveredLabel.panel.h,
    aligned: hoveredLabel.panel.top === hoveredLabel.headerBottom,
  });
  const shotOpen = await page.shot('01-desktop-mega-open.png');

  await page.move(base.trigger.cx, base.trigger.bottom + 8); // inside the 20px gap
  await sleep(300);
  const inGap = await page.evaluate(PROBE);
  record('crossing the 20px gap keeps it open', inGap.visible, { visible: inGap.visible, hovered: inGap.hovered });

  await page.move(base.trigger.cx + 40, hoveredLabel.panel.top + 30); // inside the panel
  await sleep(300);
  const inPanel = await page.evaluate(PROBE);
  record('pointer inside panel keeps it open', inPanel.visible, { visible: inPanel.visible });

  /* diagonal escape: leave sideways then come back quickly (grace window) */
  await page.move(base.trigger.cx - 120, base.trigger.bottom + 12);
  await sleep(60);
  await page.move(base.panel ? 400 : 400, hoveredLabel.panel.top + 40);
  await sleep(120);
  const diag = await page.evaluate(PROBE);
  record('diagonal move still lands in panel', diag.visible, { visible: diag.visible });

  /* leaving entirely closes it after the grace window */
  await page.move(1200, 620);
  await sleep(500);
  const left = await page.evaluate(PROBE);
  record('leaving closes the panel', !left.visible, { visible: left.visible, opacity: left.opacity });

  /* ---- 2. a real click inside the panel navigates ---- */
  await page.move(base.trigger.cx, base.trigger.cy);
  await sleep(350);
  const linkBox = await page.evaluate(`
    const a = document.querySelector('#products-mega a[href$="/power-supplies/"]');
    const r = a.getBoundingClientRect();
    return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
  `);
  await page.move(linkBox.x, linkBox.y);
  await sleep(250);
  await page.click(linkBox.x, linkBox.y);
  await sleep(1200);
  const afterClick = await page.evaluate(`return { path: location.pathname };`);
  record('click inside panel navigates', afterClick.path === '/products/power-supplies/', { path: afterClick.path });

  /* current range is marked inside the flyout */
  await page.move(base.trigger.cx, base.trigger.cy);
  await sleep(350);
  const current = await page.evaluate(`
    const a = document.querySelector('#products-mega a.is-current');
    return { found: !!a, href: a ? a.getAttribute('href') : null, expanded: document.getElementById('products-trigger').getAttribute('aria-expanded') };
  `);
  record('current series highlighted in flyout', current.found && current.href === '/products/power-supplies/', current);

  /* ---- 3. keyboard: focus opens, Escape closes ---- */
  await page.move(1200, 620);
  await sleep(350);
  const kb = await page.evaluate(`
    const t = document.getElementById('products-trigger');
    const li = t.parentElement;
    t.focus();
    const opened = li.classList.contains('is-open');
    t.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return { opened, closed: !li.classList.contains('is-open'), focused: document.activeElement === t, expanded: t.getAttribute('aria-expanded') };
  `);
  record('keyboard focus opens, Escape closes', kb.opened && kb.closed && kb.focused, kb);

  /* ---- 4. mid widths: no overflow, panel fits ---- */
  for (const w of [1280, 1024, 981]) {
    await page.viewport(w, 900);
    await page.goto(`${BASE}/products/`);
    const p = await page.evaluate(PROBE);
    await page.move(p.trigger.cx, p.trigger.cy);
    await sleep(350);
    const h = await page.evaluate(PROBE);
    record(`mid ${w}: panel fits, no overflow`, h.overflowX <= 0 && h.panel.left >= 0 && h.panel.left + h.panel.w <= w, {
      overflowX: h.overflowX,
      left: h.panel.left,
      right: h.panel.right,
      w,
    });
    if (w === 1024) await page.shot('02-tablet-1024-mega.png');
  }

  /* ---- 5. RTL ---- */
  await page.viewport(1440, 900);
  await page.goto(`${BASE}/ar/products/`);
  const rtlBase = await page.evaluate(PROBE);
  await page.move(rtlBase.trigger.cx, rtlBase.trigger.cy);
  await sleep(400);
  const rtl = await page.evaluate(PROBE);
  const mirrorOk = rtl.dir === 'rtl' && rtl.panel.right >= rtl.trigger.right && rtl.panel.left >= 0 && rtl.overflowX <= 0;
  record('RTL panel mirrors and fits', mirrorOk, {
    dir: rtl.dir,
    panel: { left: rtl.panel.left, right: rtl.panel.right },
    triggerRight: rtl.trigger.right,
    overflowX: rtl.overflowX,
  });
  const shotRtl = await page.shot('03-rtl-mega.png');

  /* ---- 6. mobile drawer ---- */
  await page.viewport(375, 812, { mobile: true, dsf: 2 });
  await page.goto(`${BASE}/products/`);
  const drawer = await page.evaluate(`
    const trig = document.getElementById('products-trigger');
    const closedBridge = getComputedStyle(trig, '::before').display;
    document.getElementById('burger').click();
    const menu = document.querySelector('.menu');
    const mega = document.getElementById('products-mega');
    const cs = getComputedStyle(mega);
    const a = mega.querySelector('a').getBoundingClientRect();
    return {
      menuOpen: menu.classList.contains('open'),
      menuDisplay: getComputedStyle(menu).display,
      bridgeOpen: getComputedStyle(trig, '::before').display,
      closedBridge,
      megaVisibility: cs.visibility,
      megaPosition: cs.position,
      linkH: Math.round(a.height),
      status: document.getElementById('burger').getAttribute('aria-expanded'),
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth
    };
  `);
  await sleep(300);
  const shotMob = await page.shot('04-mobile-drawer.png');
  record('mobile drawer shows static product list', drawer.menuOpen && drawer.megaVisibility === 'visible' && drawer.megaPosition === 'static' && drawer.bridgeOpen === 'none' && drawer.overflowX <= 0, drawer);

  /* narrow widths: nothing may scroll sideways */
  for (const [w, h] of [[320, 700], [414, 896], [768, 1024]]) {
    await page.viewport(w, h, { mobile: w < 700, dsf: 1 });
    await page.goto(`${BASE}/products/`);
    const o = await page.evaluate(`return { overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth };`);
    record(`narrow ${w}: no horizontal scroll`, o.overflowX <= 0, o);
  }

  /* ---- reduced motion: panel still shows ---- */
  await page.viewport(1440, 900);
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await page.goto(`${BASE}/products/`);
  const rmBase = await page.evaluate(PROBE);
  await page.move(rmBase.trigger.cx, rmBase.trigger.cy);
  await sleep(250);
  const rm = await page.evaluate(PROBE);
  record('reduced motion still shows panel instantly', rm.visible, { opacity: rm.opacity });

  writeFileSync(path.join(OUT, 'nav-regression.json'), JSON.stringify({ at: new Date().toISOString(), results, shots: { shotOpen, shotRtl, shotMob } }, null, 2));
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${failed.length ? `${failed.length} FAILED` : 'ALL PASS'}  —  shots in ${OUT}`);
} finally {
  try {
    ws.close();
  } catch {}
  chrome.kill();
  await sleep(300);
  process.exit(results.some((r) => !r.ok) ? 1 : 0);
}
