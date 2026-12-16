import fs from 'node:fs';
for (const f of ['dist/index.html', 'dist/book/index.html', 'dist/stay/presidential-residence/index.html']) {
  const h = fs.readFileSync(f, 'utf8');
  const opens = (h.match(/<small(?:\s|>)/g) || []).length;
  const closes = (h.match(/<\/small>/g) || []).length;
  console.log(f, { opens, closes, sample: h.slice(h.indexOf('<small') - 80, h.indexOf('<small') + 160).replace(/\s+/g, ' ') });
}
