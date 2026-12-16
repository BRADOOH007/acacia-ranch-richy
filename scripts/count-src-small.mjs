import fs from 'node:fs';
const s = fs.readFileSync('src/pages/index.astro', 'utf8');
console.log('source opens', (s.match(/<small(?:\s|>)/g) || []).length, 'closes', (s.match(/<\/small>/g) || []).length);
const h = fs.readFileSync('dist/index.html', 'utf8');
console.log('dist opens', (h.match(/<small(?:\s|>)/g) || []).length, 'closes', (h.match(/<\/small>/g) || []).length);
