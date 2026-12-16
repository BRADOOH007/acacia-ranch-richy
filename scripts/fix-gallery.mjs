import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const idx = lines.findIndex(l => l.trim() === "];" && lines[lines.indexOf(l)-1]?.includes("romsky-2"));
console.log('idx', idx + 1);
const insert = [
  "  { name: 'pool', alt: 'Indoor swimming pool at Acacia Ranch', caption: 'Indoor pool' },",
  "  { name: 'firepit-swing', alt: 'Fire pit and swing beside the pond', caption: 'Fire pit & swing' },",
  "  { name: 'bathtub', alt: 'Freestanding bathtub at Acacia Ranch', caption: 'Spa bathrooms' },",
  "  { name: 'balloon-2', alt: 'Hot air balloon flight at sunrise', caption: 'Hot air balloon' },",
  "  { name: 'nightatv-3', alt: 'Night ATV trail at Acacia Ranch', caption: 'Night ATV drive' },",
  "  { name: 'eternal-3', alt: 'Private celebration dinner at Acacia Ranch', caption: 'Celebrations' },",
];
if (idx >= 0) {
  lines.splice(idx, 0, ...insert);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
