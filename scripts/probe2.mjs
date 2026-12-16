import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const urls = { orig: 'https://acaciaranch.co.ke/', local: 'http://localhost:4321/' };
const port = 9200 + Math.floor(Math.random() * 120);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(os.tmpdir(), `oc-probe2-${Date.now()}`)}`,'about:blank'], { stdio: 'ignore' });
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
  const out = {};
  const s = document.getElementById('suites');
  const card = s.querySelector('.lv');
  const body = card.querySelector('.body');
  const items = ['h3','p','.acts','.acts .btn','.acts .btn.line'];
  out.cardH = Math.round(card.getBoundingClientRect().height);
  out.bodyH = Math.round(body.getBoundingClientRect().height);
  out.bodyPad = getComputedStyle(body).padding;
  out.bodyGap = getComputedStyle(body).gap;
  out.bodyJustify = getComputedStyle(body).justifyContent;
  for (const sel of items) {
    const el = card.querySelector(sel);
    if (!el) { out[sel] = null; continue; }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[sel] = { h: Math.round(r.height), top: Math.round(r.top), mt: cs.marginTop, mb: cs.marginBottom, lh: cs.lineHeight, fs: cs.fontSize, pad: cs.padding, flex: cs.flex };
  }
  const acts = card.querySelector('.acts');
  out.actsChildren = Array.from(acts.children).map((c) => ({ t: c.tagName, cls: c.className, h: Math.round(c.getBoundingClientRect().height), text: c.textContent.trim() }));
  const tp = document.getElementById('team');
  out.teamHead = tp.querySelector('.head').innerHTML.slice(0, 900);
  return out;
})()`;

const out = {};
for (const [name, url] of Object.entries(urls)) {
  await send('Page.navigate', { url });
  await sleep(3000);
  await evaluate('document.fonts.ready.then(() => true)');
  await evaluate(`(async () => { const step = 700; for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300)); return true; })()`);
  out[name] = await evaluate(script);
}
ws.close(); chrome.kill();
await fs.writeFile('reference/probe2.json', JSON.stringify(out, null, 2), 'utf8');
console.log(JSON.stringify(out, null, 2));
