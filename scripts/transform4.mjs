import fs from 'node:fs';
import { transform } from '@astrojs/compiler';
const src = fs.readFileSync('src/pages/index.astro', 'utf8');
const r = await transform(src, { filename: 'index.astro' });
const lines = r.code.split('\n');
for (let i = 790; i < 815; i += 1) console.log(i + 1, lines[i]);
