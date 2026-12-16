import fs from 'node:fs';
import path from 'node:path';
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) files.push(p); } };
walk('dist');
const rows = [];
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) rows.push({ file: f.replace(/^dist[\\/]/, ''), img: m[0].slice(0, 140) });
  }
}
console.log(rows.length);
console.table(rows.slice(0, 60));
