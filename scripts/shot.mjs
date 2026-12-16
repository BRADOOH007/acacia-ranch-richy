/**
 * Screenshot helper using system Chrome over the DevTools protocol.
 * Usage:
 *   node scripts/shot.mjs --url http://localhost:4321/ --out .shots/home --width 1440 --height 900
 *   node scripts/shot.mjs --url ... --out .shots/home-mobile --width 390 --height 844 --mobile
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(' ')
    .matchAll(/--([\w-]+)(?:\s+("[^"]*"|\S+))?/g)
    .map((m) => [m[1], m[2] ? m[2].replace(/^"|"$/g, '') : true]),
);

const url = args.url ?? 'http://localhost:4321/';
const out = args.out ?? '.shots/page';
const width = Number(args.width ?? 1440);
const height = Number(args.height ?? 900);
const mobile = Boolean(args.mobile);
const maxFrames = Number(args.frames ?? 8);
const port = 9333 + Math.floor(Math.random() * 400);

const chrome = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${path.join(os.tmpdir(), `oc-chrome-${Date.now()}`)}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDevtools() {
  for (let i = 0; i < 100; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return res.json();
    } catch {
      /* not ready */
    }
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

await waitForDevtools();

const targetRes = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
const target = await targetRes.json();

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
  const result = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return result.result?.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width,
  height,
  deviceScaleFactor: 1,
  mobile,
  screenWidth: width,
  screenHeight: height,
});

await send('Page.navigate', { url });
await sleep(2500);
await evaluate('document.fonts.ready.then(() => true)');
await sleep(500);

await fs.mkdir(path.dirname(out), { recursive: true });

const totalHeight = await evaluate('document.documentElement.scrollHeight');
const totalFrames = Math.min(maxFrames, Math.ceil(totalHeight / height));

for (let frame = 0; frame < totalFrames; frame += 1) {
  const y = frame * height;
  await evaluate(`window.scrollTo(0, ${y})`);
  await sleep(750);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${out}-${String(frame + 1).padStart(2, '0')}.png`;
  await fs.writeFile(file, Buffer.from(shot.data, 'base64'));
  console.log(`${file}  y=${y}`);
}

if (totalFrames === 0) {
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${out}-01.png`;
  await fs.writeFile(file, Buffer.from(shot.data, 'base64'));
  console.log(`${file}  y=0`);
}

ws.close();
chrome.kill();
console.log(`done: ${totalHeight}px tall, ${Math.max(totalFrames, 1)} frame(s)`);
process.exit(0);
