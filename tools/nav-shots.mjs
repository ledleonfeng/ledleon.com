/**
 * nav-shots.mjs — nav regression harness (real layout, headless Chrome over CDP).
 *
 * Serves dist/ from a temporary local server, then checks the panel geometry,
 * the hover path across the gap under the Products label, a real click inside
 * the panel, RTL mirroring, the phone drawer and horizontal overflow.
 *
 *   node tools/nav-shots.mjs [--out dir] [--base url] [--strict] [--port n]
 *
 * Exit 0 when every check passes, or when no browser can be launched on this
 * machine (reported as SKIP; --strict turns that into exit 1 for CI).
 * Exit 1 when a check fails.
 */
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const DIST = path.join(ROOT, 'dist');
const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const STRICT = argv.includes('--strict') || process.env.NAV_STRICT === '1';
const OUT = path.resolve(opt('out', path.join(ROOT, 'tools', 'reports', 'nav')));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (process.env.SKIP_NAV === '1') {
  console.log('nav: skipped (SKIP_NAV=1)');
  process.exit(0);
}

/* ---------- local static server over dist ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
};

function pickFile(urlPath) {
  const clean = decodeURIComponent((urlPath || '/').split('?')[0].split('#')[0]);
  const direct = path.join(DIST, clean.replace(/^\/+/, ''));
  if (!direct.startsWith(DIST)) return null;
  const tries = clean.endsWith('/')
    ? [path.join(direct, 'index.html')]
    : [direct, direct + '.html', path.join(direct, 'index.html')];
  for (const f of tries) {
    try {
      if (statSync(f).isFile()) return f;
    } catch {}
  }
  return null;
}

let server = null;
let BASE = opt('base', '');

async function serveDist() {
  if (!existsSync(DIST)) {
    console.log('nav: SKIP — dist/ not found, run the build first');
    process.exit(STRICT ? 1 : 0);
  }
  const notFound = path.join(DIST, '404.html');
  server = createServer((req, res) => {
    const file = pickFile(req.url);
    if (!file && !existsSync(notFound)) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('404');
      return;
    }
    const target = file || notFound;
    res.writeHead(file ? 200 : 404, {
      'content-type': MIME[path.extname(target).toLowerCase()] || 'application/octet-stream',
    });
    createReadStream(target).pipe(res);
  });
  await new Promise((done) => server.listen(Number(opt('port', 0)), '127.0.0.1', done));
  BASE = 'http://127.0.0.1:' + server.address().port;
  console.log('nav: serving dist on ' + BASE);
}

/* ---------- browser ---------- */
const BROWSERS = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const BROWSER = BROWSERS.find((p) => existsSync(p));
const PROFILE = mkdtempSync(path.join(tmpdir(), 'navrun-'));
const DEVPORT = 9410 + Math.floor(Math.random() * 300);
/* The port actually in use, because a launch that dies leaves the first one unused. */
let activePort = DEVPORT;
let currentProc = null;

async function devtoolsUrl() {
  for (let i = 0; i < 40; i++) {
    if (currentProc && currentProc.exitCode !== null) return null;
    try {
      const list = await (await fetch('http://127.0.0.1:' + activePort + '/json/list')).json();
      const page = list.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  return null;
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
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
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
          reject(new Error('timeout ' + method));
        }
      }, 30000);
    });
  }
  async goto(url) {
    this.events.length = 0;
    await this.send('Page.navigate', { url });
    for (let i = 0; i < 120; i++) {
      await sleep(100);
      if (this.events.includes('Page.loadEventFired')) break;
    }
    await sleep(200);
  }
  async evaluate(body) {
    const res = await this.send('Runtime.evaluate', {
      expression: '(() => { ' + body + ' })()',
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text + ' ' + (res.exceptionDetails.exception?.description || ''));
    }
    return res.result.value;
  }
  async viewport(w, h, mobile = false, dsf = 1) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: dsf,
      mobile,
      screenWidth: w,
      screenHeight: h,
    });
    await sleep(120);
  }
  move(x, y) {
    return this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none', buttons: 0, clickCount: 0 });
  }
  async click(x, y) {
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await sleep(60);
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
  }
  async shot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(path.join(OUT, name), Buffer.from(data, 'base64'));
  }
}

const PROBE = `
  const mega = document.getElementById('products-mega');
  const trig = document.getElementById('products-trigger');
  /* A page served while dist/ is being rewritten (or one that 404s) has no header at all.
     Say which page, instead of throwing on a null trigger and losing the whole run. */
  if (!mega || !trig) return { missing: true, path: location.pathname };
  const li = trig.parentElement;
  const cs = getComputedStyle(mega);
  const r = mega.getBoundingClientRect();
  const tr = trig.getBoundingClientRect();
  const doc = document.documentElement;
  return {
    isOpen: li.classList.contains('is-open'),
    expanded: trig.getAttribute('aria-expanded'),
    visible: cs.visibility === 'visible' && Number(cs.opacity) > 0.9,
    opacity: Number(cs.opacity),
    panel: { top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) },
    trigger: { cx: Math.round(tr.x + tr.width / 2), cy: Math.round(tr.y + tr.height / 2), right: Math.round(tr.right), bottom: Math.round(tr.bottom) },
    headerBottom: Math.round(document.querySelector('.site-header').getBoundingClientRect().height),
    overflowX: doc.scrollWidth - doc.clientWidth,
    dir: doc.dir
  };
`;

const results = [];
function check(name, ok, detail = {}) {
  results.push({ case: name, ok, ...detail });
  const extra = Object.entries(detail)
    .map(([k, v]) => k + '=' + (v && typeof v === 'object' ? JSON.stringify(v) : v))
    .join(' ');
  console.log((ok ? '  PASS  ' : '  FAIL  ') + name + (extra ? '  ' + extra : ''));
}

async function session() {
  const url = await devtoolsUrl();
  if (!url) return null;
  const ws = new WebSocket(url);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });
  const page = new Session(ws);
  await page.send('Page.enable');
  await page.send('Runtime.enable');
  await page.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });
  return page;
}

async function desktop(page) {
  await page.viewport(1440, 900);
  await page.goto(BASE + '/products/');
  const rest = await page.evaluate(PROBE);
  if (rest.missing) {
    check('desktop header present', false, { page: rest.path });
    return;
  }
  check('closed before any pointer', !rest.visible, { visible: rest.visible });

  await page.move(rest.trigger.cx, rest.trigger.cy);
  await sleep(420);
  const open = await page.evaluate(PROBE);
  check('hover on label opens the panel', open.visible && open.isOpen && open.expanded === 'true', {
    top: open.panel.top,
    size: open.panel.w + 'x' + open.panel.h,
  });
  check('panel top meets the header edge', open.panel.top === open.headerBottom, {
    top: open.panel.top,
    headerBottom: open.headerBottom,
  });
  await page.shot('01-desktop-open.png');

  await page.move(rest.trigger.cx, rest.trigger.bottom + 7);
  await sleep(320);
  const gap = await page.evaluate(PROBE);
  check('crossing the gap keeps it open', gap.visible && gap.isOpen, { visible: gap.visible });

  await page.move(rest.trigger.cx + 60, open.panel.top + 40);
  await sleep(320);
  const inside = await page.evaluate(PROBE);
  check('pointer inside the panel keeps it open', inside.visible, { visible: inside.visible });

  await page.move(1240, 640);
  await sleep(520);
  const away = await page.evaluate(PROBE);
  check('leaving closes it again', !away.visible && away.expanded === 'false', { visible: away.visible });

  await page.move(rest.trigger.cx, rest.trigger.cy);
  await sleep(400);
  const box = await page.evaluate(`
    const a = document.querySelector('#products-mega a[href$="/power-supplies/"]');
    const r = a.getBoundingClientRect();
    return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
  `);
  await page.move(box.x, box.y);
  await sleep(260);
  await page.click(box.x, box.y);
  await sleep(1300);
  const landed = await page.evaluate('return { path: location.pathname };');
  check('mouse click in the panel navigates', landed.path === '/products/power-supplies/', { path: landed.path });

  const marks = await page.evaluate(`
    const a = document.querySelector('#products-mega a.is-current');
    const nav = Array.from(document.querySelectorAll('.menu > li > a')).filter((x) => x.classList.contains('is-active'));
    return { flyout: a ? a.getAttribute('href') : null, active: nav.length };
  `);
  check('current series marked in the flyout', marks.flyout === '/products/power-supplies/', marks);
  check('one first-level item active', marks.active === 1, { active: marks.active });

  await page.move(1240, 640);
  await sleep(400);
  const kb = await page.evaluate(`
    const t = document.getElementById('products-trigger');
    const li = t.parentElement;
    t.focus();
    const opened = li.classList.contains('is-open');
    t.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return { opened, closed: !li.classList.contains('is-open'), focused: document.activeElement === t };
  `);
  check('focus opens, Escape closes and returns focus', kb.opened && kb.closed && kb.focused, kb);

  for (const w of [1280, 1024, 981]) {
    await page.viewport(w, 900);
    await page.goto(BASE + '/products/');
    const a = await page.evaluate(PROBE);
    await page.move(a.trigger.cx, a.trigger.cy);
    await sleep(360);
    const b = await page.evaluate(PROBE);
    check('panel fits at ' + w + 'px', b.overflowX <= 0 && b.panel.left >= 0 && b.panel.right <= w, {
      overflowX: b.overflowX,
      left: b.panel.left,
      right: b.panel.right,
    });
    if (w === 1024) await page.shot('02-desktop-1024.png');
  }

  await page.viewport(1440, 900);
  await page.goto(BASE + '/ar/products/');
  const rtlRest = await page.evaluate(PROBE);
  await page.move(rtlRest.trigger.cx, rtlRest.trigger.cy);
  await sleep(420);
  const rtl = await page.evaluate(PROBE);
  check(
    'RTL panel mirrors and stays on screen',
    rtl.dir === 'rtl' && rtl.overflowX <= 0 && rtl.panel.right >= rtl.trigger.right && rtl.panel.left >= 0,
    { dir: rtl.dir, panel: { left: rtl.panel.left, right: rtl.panel.right }, triggerRight: rtl.trigger.right }
  );
  await page.shot('03-rtl.png');
}

async function phone(page) {
  await page.viewport(375, 812, true, 2);
  await page.goto(BASE + '/products/');
  const d = await page.evaluate(`
    const trig = document.getElementById('products-trigger');
    const bridgeClosed = getComputedStyle(trig, '::before').display;
    document.getElementById('burger').click();
    const menu = document.querySelector('.menu');
    const mega = document.getElementById('products-mega');
    const cs = getComputedStyle(mega);
    const link = mega.querySelector('a').getBoundingClientRect();
    return {
      open: menu.classList.contains('open'),
      bridgeClosed,
      bridgeOpen: getComputedStyle(trig, '::before').display,
      position: cs.position,
      visible: cs.visibility,
      row: Math.round(link.height),
      locked: document.documentElement.classList.contains('menu-open'),
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth
    };
  `);
  await sleep(320);
  await page.shot('04-phone-drawer.png');
  check(
    'drawer lists the series flat and holds the scroll',
    d.open && d.position === 'static' && d.visible === 'visible' && d.bridgeOpen === 'none' && d.locked && d.overflowX <= 0,
    d
  );
  check('drawer rows are finger-sized', d.row >= 44, { row: d.row });

  await page.viewport(1280, 900);
  await sleep(420);
  const r = await page.evaluate(`
    const menu = document.querySelector('.menu');
    return { open: menu.classList.contains('open'), locked: document.documentElement.classList.contains('menu-open') };
  `);
  check('growing to desktop drops the drawer and its lock', !r.open && !r.locked, r);

  for (const w of [[320, 700], [414, 896], [768, 1024], [980, 900]]) {
    await page.viewport(w[0], w[1], w[0] < 700);
    await page.goto(BASE + '/products/');
    const o = await page.evaluate('return { overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth };');
    check('no horizontal scroll at ' + w[0] + 'px', o.overflowX <= 0, o);
  }
}

async function labels(page) {
  for (const item of [['it', 981], ['de', 981], ['it', 1199], ['ru', 1024]]) {
    await page.viewport(item[1], 900);
    await page.goto(BASE + '/' + item[0] + '/products/');
    const o = await page.evaluate(`
      const nav = document.querySelector('.nav');
      return { overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth, navH: Math.round(nav.getBoundingClientRect().height) };
    `);
    check(item[0] + ' bar fits at ' + item[1] + 'px', o.overflowX <= 0 && o.navH === 74, o);
  }

  await page.viewport(1440, 900);
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await page.goto(BASE + '/products/');
  const rest = await page.evaluate(PROBE);
  await page.move(rest.trigger.cx, rest.trigger.cy);
  await sleep(260);
  const rm = await page.evaluate(PROBE);
  check('reduced motion still reveals the panel', rm.visible, { opacity: rm.opacity });
}

mkdirSync(OUT, { recursive: true });
const started = Date.now();
let ran = false;
let chrome = null;

await serveDist();
if (!BROWSER) {
  console.log('nav: SKIP — no Chrome/Edge/Chromium on this machine (CHROME_PATH overrides)');
  if (server) server.close();
  process.exit(STRICT ? 1 : 0);
}

/* A browser that is installed is not the same as a browser that runs: Chrome on this
   workstation spawns and dies before it opens a DevTools port, which used to turn the whole
   gate into a silent SKIP at the end of a five-minute build. Try each candidate in turn. */
let page = null;
for (const [i, candidate] of BROWSERS.filter((p) => existsSync(p)).entries()) {
  chrome = spawn(
    candidate,
    [
      '--headless=new',
      '--remote-debugging-port=' + (DEVPORT + i),
      '--user-data-dir=' + PROFILE + '-' + i,
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-gpu',
      '--force-device-scale-factor=1',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );
  chrome.on('error', () => {});
  activePort = DEVPORT + i;
  currentProc = chrome;
  page = await session();
  if (page) {
    if (i > 0) console.log('nav: using ' + candidate + ' (earlier candidates did not open a port)');
    break;
  }
  try {
    chrome.kill();
  } catch {}
  chrome = null;
}

try {
  if (!page) {
    console.log('nav: SKIP — headless browser did not open a debug port here');
    if (server) server.close();
    if (STRICT) {
      console.log('nav: strict mode counts a missing browser as a failure');
      process.exit(1);
    }
    process.exit(0);
  }
  await desktop(page);
  await phone(page);
  await labels(page);
  ran = true;
} catch (err) {
  console.log('\nnav: ERROR — ' + err.message);
} finally {
  try {
    chrome.kill();
  } catch {}
  if (server) server.close();
}

if (!ran) {
  console.log('nav: could not complete the run');
  process.exit(1);
}

const failed = results.filter((r) => !r.ok);
writeFileSync(
  path.join(OUT, 'nav-regression.json'),
  JSON.stringify(
    { at: new Date().toISOString(), base: BASE, passed: results.length - failed.length, failed: failed.length, results },
    null,
    2
  )
);
console.log(
  '\nnav: ' + (results.length - failed.length) + '/' + results.length + ' passed in ' +
    ((Date.now() - started) / 1000).toFixed(1) + 's — ' + path.join(OUT, 'nav-regression.json')
);
if (failed.length) {
  console.log('nav: FAILED — ' + failed.map((f) => f.case).join(' | '));
  process.exit(1);
}
process.exit(0);
