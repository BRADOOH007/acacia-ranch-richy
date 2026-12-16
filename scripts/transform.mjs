import fs from 'node:fs';
import { transform } from '@astrojs/compiler';
const src = fs.readFileSync('src/pages/index.astro', 'utf8');
const result = await transform(src, { filename: 'index.astro' });
let code = result.code;
const i = code.indexOf('class="ktable"');
console.log('transform length', code.length, 'at', i);
console.log(code.slice(i - 400, i + 1800));
