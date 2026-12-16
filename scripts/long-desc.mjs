import fs from 'node:fs';
import path from 'node:path';
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) files.push(p); } };
walk('dist');
const rows = [];
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  const d = h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (d.length > 170) rows.push({ page: f.replace(/^dist[\\/]/, '').replace(/index\.html$/, '') || '/', len: d.length, description: d });
}
console.table(rows);
