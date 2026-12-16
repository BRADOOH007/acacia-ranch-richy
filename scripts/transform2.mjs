import fs from 'node:fs';
import { transform } from '@astrojs/compiler';
const src = fs.readFileSync('src/pages/index.astro', 'utf8');
const r = await transform(src, { filename: 'index.astro' });
const c = r.code;
for (const needle of ['class="gdt"', 'id="ktable"', 'class="kidsbox"', '<!-- EXPERIENCES']) {
  const i = c.indexOf(needle);
  console.log('\n===', needle, i);
  console.log(c.slice(i - 300, i + 900).replace(/\$\$render`/g, ''));
}
