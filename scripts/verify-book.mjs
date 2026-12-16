import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const base = 'http://localhost:4321';
const port = 9700 + Math.floor(Math.random() * 100);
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
    `--user-data-dir=${path.join(os.tmpdir(), `oc-book-${Date.now()}`)}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);
for (let i = 0; i < 100; i += 1) {
  try { if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break; } catch {}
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
  const m = JSON.parse(event.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  id += 1;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result?.value;
};
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const homepage = await fs.readFile('dist/index.html', 'utf8');
const links = [...homepage.matchAll(/href="(\/book\/\?[^"]+)"/g)].map((m) => m[1]);

const rows = [];
for (const url of links) {
  await send('Page.navigate', { url: `${base}${url}` });
  await sleep(500);
  await evaluate('document.fonts.ready.then(() => true)');
  const result = await evaluate(`(() => {
    const form = document.querySelector('[data-booking-form]');
    const notes = document.querySelector('textarea[name="message"]');
    const catalog = form?.dataset.catalog ? JSON.parse(form.dataset.catalog) : {};
    const params = new URLSearchParams(location.search);
    const suite = document.getElementById('suiteSelect');
    const checked = Array.from(document.querySelectorAll('input[name="addon"]:checked')).map((i) => i.value);
    const keys = ['suite','package','arrival','transfer','experience','game-drive','team'];
    const slugKey = keys.find((k) => params.get(k));
    const slug = slugKey ? params.get(slugKey) : (params.get('kids') ? 'kids' : null);
    let expected = null;
    if (slugKey === 'suite') expected = suite?.value === slug ? 'suite selected' : 'suite mismatch';
    else if (slug === 'kids') expected = notes?.value.includes("Kids' activities requested") ? 'kids noted' : 'kids missing';
    else if (slug) {
      const item = catalog[slug];
      expected = notes?.value.includes(item?.label ?? slug) && notes?.value.includes('KES') ? 'noted with price' : 'note/price missing';
    }
    return {
      slug,
      expected,
      checked,
      note: (notes?.value || '').split('\\n')[0],
      suite: suite?.value || null,
      catalogKeys: Object.keys(catalog).length,
    };
  })()`);
  rows.push({ url: url.replace('/book/?', ''), ...result });
}

await send('Page.navigate', { url: `${base}/book/?suite=presidential-residence&experience=hot-air-balloon` });
await sleep(500);
const wa = await evaluate(`(() => {
  window.__wa = null;
  window.open = (url) => { window.__wa = url; return null; };
  const form = document.querySelector('[data-booking-form]');
  const set = (name, value) => { const el = form.querySelector('[name="' + name + '"]'); if (el) el.value = value; };
  set('name', 'Test Guest'); set('phone', '+254700000000'); set('email', 'test@example.com');
  set('country', 'Kenya'); set('arrival', '2026-12-10'); set('departure', '2026-12-12');
  set('adults', '2'); set('children', '1'); set('rooms', '2');
  const changed = (name) => form.querySelector('[name="' + name + '"]')?.dispatchEvent(new Event('change', { bubbles: true }));
  ['meal', 'rooms', 'arrival', 'departure'].forEach((name) => {
    if (name === 'meal') form.querySelector('[name="meal"]').value = 'fb';
    changed(name);
  });
  const msg = form.querySelector('[name="message"]');
  if (msg) msg.value = msg.value ? msg.value + '\\nLate arrival, please.' : 'Late arrival, please.';
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  return window.__wa ? decodeURIComponent(window.__wa) : null;
})()`);

ws.close();
chrome.kill();

const bad = rows.filter((r) => !r.expected || r.expected.includes('missing') || r.expected.includes('mismatch'));
console.table(rows);
console.log('deep links checked:', rows.length, 'failures:', bad.length);
console.log('\nWHATSAPP MESSAGE:\n' + (wa || 'FAILED'));
console.log('\nmessage checks:', {
  name: wa?.includes('Name: Test Guest'),
  phone: wa?.includes('Phone / WhatsApp: +254700000000'),
  dates: wa?.includes('Arrival: 10 December 2026') && wa?.includes('Departure: 12 December 2026'),
  guests: wa?.includes('Guests: 2 adult(s), 1 child(ren)'),
  suite: wa?.includes('Suite:') && wa?.includes('Configuration:'),
  board: wa?.includes('Board: Full board'),
  addon: wa?.includes('Experience requested: Hot Air Balloon Experience'),
  price: wa?.includes('KES'),
  deposit: wa?.includes('50% deposit') && wa?.includes('balance is due before arrival'),
});
process.exit(bad.length ? 1 : 0);
