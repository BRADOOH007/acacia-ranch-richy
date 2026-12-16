import fs from 'node:fs';
import { transform } from '@astrojs/compiler';
const src = fs.readFileSync('src/pages/index.astro', 'utf8');
const r = await transform(src, { filename: 'index.astro' });
const c = r.code;
const lines = c.split('\n');
lines.forEach((line, i) => {
  const n = (line.match(/<small/g) || []).length;
  const m = (line.match(/<\/small>/g) || []).length;
  if (n > 1 || (n && line.trim().startsWith('<small>')) || (m && line.trim().startsWith('</small>'))) {
    console.log(i + 1, JSON.stringify(line.trim().slice(0, 160)));
  }
});
