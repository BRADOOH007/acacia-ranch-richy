import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const htmlFiles = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.html')) htmlFiles.push(p);
  }
};
walk(root);

const ids = new Set();
const internal = new Map();
let waFloat = 0;
let reserveHash = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
  for (const m of html.matchAll(/href="([^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('#reserve')) reserveHash += 1;
    if (href.includes('wa.me/254754677223')) waFloat += 1;
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const clean = href.split(/[?#]/)[0];
    if (!internal.has(clean)) internal.set(clean, new Set());
    internal.get(clean).add(file);
  }
}

const missing = [];
for (const href of internal.keys()) {
  let target = path.join(root, href.replace(/^\//, ''));
  if (!path.extname(target)) target = path.join(target, 'index.html');
  if (!fs.existsSync(target)) missing.push({ href, target });
}

const home = fs.readFileSync('dist/index.html', 'utf8');
const homeHashes = [...home.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
const missingAnchors = [...new Set(homeHashes.filter((id) => !ids.has(id)))];

console.log('html pages:', htmlFiles.length);
console.log('unique internal links:', internal.size, 'missing:', missing.length);
if (missing.length) console.table(missing);
console.log('unique element ids:', ids.size);
console.log('home hash links:', new Set(homeHashes).size, 'missing anchors:', missingAnchors.length);
if (missingAnchors.length) console.log(missingAnchors);
console.log('WhatsApp float links:', waFloat);
console.log('reserve hash links:', reserveHash);
process.exit(missing.length || missingAnchors.length || reserveHash ? 1 : 0);
