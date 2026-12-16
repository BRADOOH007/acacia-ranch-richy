import fs from 'node:fs';
const h = fs.readFileSync('dist/about/index.html', 'utf8');
const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
for (const img of imgs) console.log(img.includes('alt=') ? 'HAS ALT' : 'NO ALT', img.slice(-160));
