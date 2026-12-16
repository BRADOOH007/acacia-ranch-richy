import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const url = process.argv[2] ?? 'https://acaciaranch.co.ke/';
const out = process.argv[3] ?? 'reference/original.html';
const port = 9800 + Math.floor(Math.random() * 100);

const chrome = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${path.join(os.tmpdir(), `oc-chrome-dump-${Date.now()}`)}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function devtools() {
  for (let i = 0; i < 100; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return res.json();
    } catch {}
    await sleep(200);
  }
  throw new Error('no chrome');
}
await devtools();

const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.addEventListener('open', res, { once: true });
  ws.addEventListener('error', rej, { once: true });
});

let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    id += 1;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
await sleep(3500);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>true)', awaitPromise: true });
await sleep(500);

async function evalValue(expression) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return r.result?.value;
}

const html = await evalValue('document.documentElement.outerHTML');
await fs.mkdir(path.dirname(out), { recursive: true });
await fs.writeFile(out, html, 'utf8');

const cssHrefs = (await evalValue(`JSON.stringify(Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l=>l.href))`)) ?? '[]';
const css = JSON.parse(cssHrefs);
for (let i = 0; i < css.length; i += 1) {
  const text = await (await fetch(css[i])).text();
  await fs.writeFile(`reference/original-${i}.css`, text, 'utf8');
}

const imgs = JSON.parse((await evalValue(`JSON.stringify(Array.from(new Set(Array.from(document.images).map(i=>i.getAttribute('src')))))`)) ?? '[]');
await fs.writeFile('reference/original-images.json', JSON.stringify(imgs, null, 2), 'utf8');

console.log('wrote', out, html.length, 'chars;', css.length, 'css;', imgs.length, 'images');
ws.close();
chrome.kill();
process.exit(0);
