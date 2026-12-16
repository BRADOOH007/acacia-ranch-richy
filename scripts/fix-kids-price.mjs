import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
// find the line with "</p>" after kids card (line ~244)
const idx = lines.findIndex((l, i) => l.includes('Board guests.') && lines[i+1]?.trim() === '</p>');
console.log('found', idx);
if (idx >= 0) {
  lines.splice(idx + 1, 0, '            <p class="small mt-2">From KES 300 per child.</p>');
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
