import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync('reference/text.json', 'utf8'));
const compact = (s) => s.replace(/\s+/g, '');
for (let i = 0; i < data.orig.length; i += 1) {
  const a = compact(data.orig[i].text || '');
  const b = compact(data.local[i].text || '');
  if (a === b) continue;
  let p = 0;
  while (p < Math.min(a.length, b.length) && a[p] === b[p]) p += 1;
  let s = 0;
  while (s < Math.min(a.length, b.length) - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s += 1;
  console.log(`\n== ${i} ${data.orig[i].id}`);
  console.log('prefix', JSON.stringify(a.slice(Math.max(0, p - 70), p)));
  console.log('orig mid', JSON.stringify(a.slice(p, a.length - s)));
  console.log('loc  mid', JSON.stringify(b.slice(p, b.length - s)));
  console.log('suffix', JSON.stringify(a.slice(a.length - s, a.length - s + 70)));
}
