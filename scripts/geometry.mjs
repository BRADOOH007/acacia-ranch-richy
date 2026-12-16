import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const urls = {
  orig: 'https://acaciaranch.co.ke/',
  local: 'http://localhost:4321/',
};
const port = 9600 + Math.floor(Math.random() * 120);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${path.join(os.tmpdir(), `oc-geom-${Date.now()}`)}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

for (let i = 0; i < 100; i += 1) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/version`);
    if (res.ok) break;
  } catch {}
  await sleep(200);
}

const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});
let id = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    id += 1;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return r.result?.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
  screenWidth: 1440,
  screenHeight: 900,
});

const out = {};
for (const [name, url] of Object.entries(urls)) {
  await send('Page.navigate', { url });
  await sleep(3200);
  await evaluate('document.fonts.ready.then(() => true)');
  await evaluate(`(async () => {
    const step = 700;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
    return true;
  })()`);
  await sleep(600);
  out[name] = await evaluate(`(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + window.scrollY), h: Math.round(r.height) }; };
    const sections = Array.from(document.querySelectorAll('section, .quote')).map((s) => ({
      id: s.id || null, cls: s.className || null, ...box(s),
      h2: (s.querySelector('h2') || {}).textContent || null,
    }));
    const heights = {};
    document.querySelectorAll('section').forEach((s) => {
      const key = s.id || s.className || 'x';
      heights[key] = box(s).h;
    });
    return { total: document.documentElement.scrollHeight, sections, heights };
  })()`);
}

ws.close();
chrome.kill();

const o = out.orig;
const l = out.local;
console.log('total', o.total, l.total, 'delta', l.total - o.total);
const count = Math.max(o.sections.length, l.sections.length);
const rows = [];
for (let i = 0; i < count; i += 1) {
  const a = o.sections[i] || {};
  const b = l.sections[i] || {};
  rows.push({
    i,
    id: a.id ?? b.id,
    origTop: a.top,
    locTop: b.top,
    dTop: a.top != null && b.top != null ? b.top - a.top : null,
    origH: a.h,
    locH: b.h,
    dH: a.h != null && b.h != null ? b.h - a.h : null,
  });
}
console.table(rows);
await fs.writeFile('reference/geometry.json', JSON.stringify(out, null, 2), 'utf8');
