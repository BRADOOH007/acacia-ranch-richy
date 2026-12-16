import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const port = 9500 + Math.floor(Math.random() * 100);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(os.tmpdir(), `oc-probe4-${Date.now()}`)}`,'about:blank'], { stdio: 'ignore' });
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
await send('Page.navigate', { url: 'http://localhost:4321/' });
await sleep(3000);
const out = await evaluate(`(() => {
  const chain = [];
  let el = document.querySelector('.closing .wrap');
  while (el) {
    const cs = getComputedStyle(el);
    chain.push({ tag: el.tagName, cls: el.className, id: el.id, fs: cs.fontSize, zoom: cs.zoom });
    el = el.parentElement;
  }
  return { chain, smallInfo: (() => { const w = document.querySelector('.closing .wrap'); const small = w.parentElement.parentElement; if (!small || small.tagName !== 'SMALL') return { tag: small && small.tagName }; return { tag: small.tagName, childCount: small.children.length, first: small.firstElementChild && (small.firstElementChild.id || small.firstElementChild.className), last: small.lastElementChild && (small.lastElementChild.id || small.lastElementChild.className), prev: small.previousElementSibling && (small.previousElementSibling.id || small.previousElementSibling.className), parentTag: small.parentElement && small.parentElement.tagName }; })(), parentHtml: (() => { const w = document.querySelector('.closing .wrap'); const s = w.parentElement; return { tag: s.tagName, start: s.outerHTML.slice(0, 200), first: s.firstElementChild && s.firstElementChild.className, last: s.lastElementChild && s.lastElementChild.className, len: s.outerHTML.length }; })(), bodyInline: document.body.getAttribute('style'), htmlFs: getComputedStyle(document.documentElement).fontSize, bodyFs: getComputedStyle(document.body).fontSize, sheets: Array.from(document.styleSheets).map((s) => s.href) };
})()`);
console.log(JSON.stringify(out, null, 1));
ws.close(); chrome.kill();
