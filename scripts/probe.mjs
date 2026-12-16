import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const urls = {
  orig: 'https://acaciaranch.co.ke/',
  local: 'http://localhost:4321/',
};
const port = 9800 + Math.floor(Math.random() * 120);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(os.tmpdir(), `oc-probe-${Date.now()}`)}`,'about:blank'],
  { stdio: 'ignore' },
);
for (let i = 0; i < 100; i += 1) {
  try { if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break; } catch {}
  await sleep(200);
}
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
  const box = (el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height) }; };
  const pick = (sel) => Array.from(document.querySelectorAll(sel));
  const sec = (id) => document.getElementById(id);
  const summarizeSection = (id) => {
    const s = sec(id);
    if (!s) return null;
    const head = s.querySelector('.head');
    const levels = s.querySelector('.levels');
    const cards = Array.from(s.querySelectorAll('.lv')).map((c) => {
      const ph = c.querySelector('.ph');
      const body = c.querySelector('.body');
      const img = c.querySelector('.ph img');
      const h3 = c.querySelector('h3');
      const p = c.querySelector('.body > p');
      const ul = c.querySelector('ul');
      const acts = c.querySelector('.acts');
      const det = c.querySelector('details');
      return {
        h: box(c).h,
        phH: ph ? box(ph).h : null,
        imgH: img ? Math.round(img.getBoundingClientRect().height) : null,
        bodyH: body ? box(body).h : null,
        h3H: h3 ? Math.round(h3.getBoundingClientRect().height) : null,
        pText: p ? p.textContent.slice(0, 90) : null,
        pLines: p ? Math.round(p.getBoundingClientRect().height / parseFloat(getComputedStyle(p).lineHeight)) : null,
        ulH: ul ? box(ul).h : null,
        detH: det ? box(det).h : null,
        actsTop: acts ? box(acts).top : null,
      };
    });
    return { id, h: box(s).h, headH: head ? box(head).h : null, levelsTop: levels ? box(levels).top : null, levelsH: levels ? box(levels).h : null, cards };
  };
  return ['suites','sky','transfers','activities','team','reserve'].map(summarizeSection);
})()`;

const out = {};
for (const [name, url] of Object.entries(urls)) {
  await send('Page.navigate', { url });
  await sleep(3200);
  await evaluate('document.fonts.ready.then(() => true)');
  await evaluate(`(async () => { const step = 700; for (let y = 0; y < document.body.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400)); return true; })()`);
  await sleep(500);
  out[name] = await evaluate(script);
}
ws.close(); chrome.kill();
await fs.writeFile('reference/probe.json', JSON.stringify(out, null, 2), 'utf8');
for (let i = 0; i < out.orig.length; i += 1) {
  const a = out.orig[i], b = out.local[i];
  console.log(`\n== ${a.id} origH=${a.h} locH=${b.h} delta=${b.h - a.h} head ${a.headH}/${b.headH} levels ${a.levelsH}/${b.levelsH}`);
  const n = Math.max(a.cards.length, b.cards.length);
  for (let c = 0; c < n; c += 1) {
    const x = a.cards[c] || {}, y = b.cards[c] || {};
    console.log(` card${c}: h ${x.h}/${y.h} ph ${x.phH}/${y.phH} img ${x.imgH}/${y.imgH} body ${x.bodyH}/${y.bodyH} h3 ${x.h3H}/${y.h3H} pLines ${x.pLines}/${y.pLines} ul ${x.ulH}/${y.ulH} det ${x.detH}/${y.detH}`);
    if (x.pText !== y.pText) console.log(`   p orig: ${x.pText}\n   p loc : ${y.pText}`);
  }
}
