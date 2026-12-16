import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const start = lines.findIndex((l) => l.trim() === '<img');
console.log('img line index', start);
if (start >= 0) {
  let end = start;
  while (end < lines.length && !lines[end].trim().startsWith('/>')) end += 1;
  end += 1;
  console.log('removing', start + 1, 'to', end);
  lines.splice(start, end - start);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
