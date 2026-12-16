import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const urls = { orig: 'https://acaciaranch.co.ke/', local: 'http://localhost:4321/' };
const port = 9900 + Math.floor(Math.random() * 80);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(os.tmpdir(), `oc-text-${Date.now()}`)}`,'about:blank'], { stdio: 'ignore' });
for (let i = 0; i < 100; i += 1) { try { if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break; } catch {} await sleep(200); }
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.addEventListener('open', res, { once: true }); ws.addEventListener('error', rej, { once: true }); });
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); } });
const send = (method, params = {}) => new Promise((resolve, reject) => { id += 1; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false, screenWidth: 1440, screenHeight: 900 });

const script = `(() => {
  const norm = (s) => s.replace(/\\s+/g, ' ').trim();
  const sections = Array.from(document.querySelectorAll('section, .quote')).map((s) => ({
    id: s.id || s.className || null,
    text: norm(s.textContent),
    imgSrcs: Array.from(s.querySelectorAll('img')).map((i) => (i.getAttribute('src') || '').split('/').pop().replace(/\\.[a-f0-9]+_?\\d*\\.(webp|jpg|png)$/i, '')).filter(Boolean),
  }));
  return sections;
})()`;

const out = {};
for (const [name, url] of Object.entries(urls)) {
  await send('Page.navigate', { url });
  await sleep(3200);
  await evaluate('document.fonts.ready.then(() => true)');
  await evaluate(`(async () => { const step = 700; for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300)); return true; })()`);
  out[name] = await evaluate(script);
}
ws.close(); chrome.kill();
await fs.writeFile('reference/text.json', JSON.stringify(out, null, 2), 'utf8');

for (let i = 0; i < Math.max(out.orig.length, out.local.length); i += 1) {
  const a = out.orig[i] || {}, b = out.local[i] || {};
  console.log(`\n== ${i} ${a.id} / ${b.id}  textLen ${a.text?.length}/${b.text?.length}`);
  if (a.text !== b.text) {
    const oa = a.text || '', ob = b.text || '';
    let k = 0;
    while (k < Math.min(oa.length, ob.length) && oa[k] === ob[k]) k += 1;
    console.log('  first diff at', k, '\n  orig:', JSON.stringify(oa.slice(Math.max(0, k - 80), k + 180)), '\n  loc :', JSON.stringify(ob.slice(Math.max(0, k - 80), k + 180)));
  } else console.log('  TEXT IDENTICAL');
}
