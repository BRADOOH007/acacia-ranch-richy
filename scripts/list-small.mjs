import fs from 'node:fs';
const h = fs.readFileSync('dist/index.html', 'utf8');
const re = /<small(?:\s[^>]*)?>/g;
let m;
let n = 0;
while ((m = re.exec(h))) {
  n += 1;
  const before = h.slice(Math.max(0, m.index - 70), m.index).replace(/\s+/g, ' ');
  const after = h.slice(m.index, m.index + 100).replace(/\s+/g, ' ');
  if (n > 50) console.log(n, h.slice(m.index - 40, m.index).replace(/\s+/g, ' '), '|OPEN|', after);
}
console.log('total', n);
