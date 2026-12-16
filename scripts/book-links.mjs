import fs from 'node:fs';
const s = fs.readFileSync('src/pages/index.astro', 'utf8');
const links = [...s.matchAll(/href="(\/book\/\?[^"]+)"/g)].map((m) => m[1]);
console.log([...new Set(links)].join('\n'));
console.log('count', links.length);
