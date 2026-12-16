import fs from 'node:fs';
import path from 'node:path';
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.astro')) files.push(p); } };
walk('src');
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const m of text.matchAll(/<CtaBand\b[\s\S]*?\/>/g)) {
    if (/\bimageAlt\s*=/.test(m[0])) continue;
    console.log('\n==', f.replace(/^src[\\/]/, ''), 'line', text.slice(0, m.index).split('\n').length);
    console.log(m[0].replace(/\s+/g, ' '));
  }
}
