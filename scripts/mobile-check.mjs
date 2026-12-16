import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const port = 9456;
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${path.join(os.tmpdir(), 'oc-mobile-check')}`,
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor() { for (let i=0;i<100;i++){try{const r=await fetch(`http://127.0.0.1:${port}/json/version`);if(r.ok)return r.json();}catch{} await sleep(200);} throw new Error('no'); }
await waitFor();
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res,rej)=>{ws.addEventListener('open',res,{once:true});ws.addEventListener('error',rej,{once:true});});
let id=0; const pending=new Map();
ws.addEventListener('message', e=>{const m=JSON.parse(e.data); if(m.id&&pending.has(m.id)){const {resolve,reject}=pending.get(m.id);pending.delete(m.id); m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result);}});
const send=(method,params={})=>new Promise((res,rej)=>{id++;pending.set(id,{resolve:res,reject:rej});ws.send(JSON.stringify({id,method,params}));});
const evalExpr=async (expr)=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true}); return r.result?.value;};

const urls = [
  'http://localhost:4321/',
  'http://localhost:4321/stay/',
  'http://localhost:4321/stay/royal-grand-suite/',
  'http://localhost:4321/reserve/',
  'http://localhost:4321/gallery/',
];

for (const url of urls) {
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true,screenWidth:390,screenHeight:844});
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate',{url});
  await sleep(2500);
  await evalExpr('document.fonts.ready.then(()=>true)');
  const overflow = await evalExpr('document.documentElement.scrollWidth - document.documentElement.clientWidth');
  const heroH = await evalExpr('document.querySelector(".hero")?.offsetHeight || 0');
  console.log(`${url}  overflow=${overflow}px  heroH=${heroH}`);
}

ws.close(); chrome.kill(); process.exit(0);
