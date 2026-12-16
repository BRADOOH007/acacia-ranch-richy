import fs from 'node:fs';
import { transform } from '@astrojs/compiler';
const src = fs.readFileSync('src/pages/index.astro', 'utf8');
const start = src.indexOf('<table class="ktable"');
const end = src.indexOf('</table>', start) + 8;
const chunk = src.slice(start, end);
const variants = {
  noFirst: chunk.replace('<small>Activity</small>', '<span class="sm">Activity</span>').replace('<small>Price per child</small>', '<span class="sm">Price per child</span>'),
  noRow: chunk.replace('<small>${usd(activity.price)}</small>', '<span class="sm">${usd(activity.price)}</span>'),
  noTotal: chunk.replace('<small>${usd(kidsActivitiesTotal)}</small>', '<span class="sm">${usd(kidsActivitiesTotal)}</span>'),
};
for (const [name, c] of Object.entries(variants)) {
  const mod = src.slice(0, start) + c + src.slice(end);
  const r = await transform(mod, { filename: 'index.astro' });
  console.log(name, 'smalls in compiled:', (r.code.match(/<small/g) || []).length, 'spurious:', (r.code.match(/<\/table><small>/g) || []).length);
}
