import fs from 'node:fs';
import path from 'node:path';

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(astro|ts)$/.test(entry.name)) files.push(p);
  }
};
walk('src');

const rows = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const re of [/<Photo\b[\s\S]*?\/>/g, /<PageHero\b[\s\S]*?\/>/g, /<CtaBand\b[\s\S]*?\/>/g]) {
    for (const m of text.matchAll(re)) {
      const tag = m[0];
      const needed = tag.startsWith('<Photo') ? /\balt\s*=/.test(tag) : /\bimageAlt\s*=/.test(tag);
      if (!needed) {
        const line = text.slice(0, m.index).split('\n').length;
        rows.push({ file: file.replace(/^src[\\/]/, ''), line, tag: tag.replace(/\s+/g, ' ').slice(0, 180) });
      }
    }
  }
}
console.log('source tags without alt:', rows.length);
console.table(rows);
