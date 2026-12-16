import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const urls = { orig: 'https://acaciaranch.co.ke/', local: 'http://localhost:4321/' };
const port = 9400 + Math.floor(Math.random() * 120);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(os.tmpdir(), `oc-probe3-${Date.now()}`)}`,'about:blank'], { stdio: 'ignore' });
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
 try {
  const m = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { h: Math.round(r.height), w: Math.round(r.width), fs: cs.fontSize, lh: cs.lineHeight, mt: cs.marginTop, mb: cs.marginBottom, pad: cs.padding }; };
  const team = document.getElementById('team').querySelector('.head');
  const teamKids = Array.from(team.children).map((c) => ({ tag: c.tagName, cls: c.className, text: c.textContent.slice(0, 60), ...m(c) }));
  const close = document.getElementById('reserve') || document.getElementById('book');
  const closeKids = Array.from(close.querySelector('.wrap').children).map((c) => ({ tag: c.tagName, cls: c.className, text: c.textContent.slice(0, 60), ...m(c) }));
  const closeWrap = m(close.querySelector('.wrap'));
  const grid = document.getElementById('actgrid');
  const acts = grid ? Array.from(grid.querySelectorAll('.act')).map((a) => ({ h: m(a).h, name: a.querySelector('h4').textContent, abg: m(a.querySelector('.abg') || a.querySelector('img')), p: m(a.querySelector('p')), h4: m(a.querySelector('h4')) })) : [];
  const teamCards = Array.from(document.querySelectorAll('#team .lv')).map((c) => ({ h: m(c).h }));
  return { teamKids, closeKids, closeWrap, acts, teamCards, closing: m(close) };
 } catch (e) { return { error: String(e && e.stack || e) }; }
})()`;

const out = {};
for (const [name, url] of Object.entries(urls)) {
  await send('Page.navigate', { url });
  await sleep(3200);
  await evaluate('document.fonts.ready.then(() => true)');
  await evaluate(`(async () => { const step = 700; for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); return true; })()`);
  out[name] = await evaluate(script);
}
ws.close(); chrome.kill();
await fs.writeFile('reference/probe3.json', JSON.stringify(out, null, 2), 'utf8');
console.log('TEAM HEAD');
for (let i = 0; i < Math.max(out.orig.teamKids.length, out.local.teamKids.length); i += 1) console.log(out.orig.teamKids[i], out.local.teamKids[i]);
console.log('CLOSING');
for (let i = 0; i < Math.max(out.orig.closeKids.length, out.local.closeKids.length); i += 1) console.log(out.orig.closeKids[i], out.local.closeKids[i]);
console.log('CLOSE WRAP', out.orig.closeWrap, out.local.closeWrap, 'section', out.orig.closing, out.local.closing);
console.log('ACTS');
for (let i = 0; i < Math.max(out.orig.acts.length, out.local.acts.length); i += 1) console.log(i, JSON.stringify(out.orig.acts[i]), JSON.stringify(out.local.acts[i]));
