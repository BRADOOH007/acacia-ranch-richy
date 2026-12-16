import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const i = lines.findIndex(l => l.includes("romsky-2, alt: 'Helicopter arrival"));
console.log('romsky line', i + 1);
const insert = [
  "  { name: 'pool', alt: 'Indoor swimming pool at Acacia Ranch', caption: 'Indoor pool' },",
  "  { name: 'firepit-swing', alt: 'Fire pit and swing beside the pond', caption: 'Fire pit & swing' },",
  "  { name: 'bathtub', alt: 'Freestanding bathtub at Acacia Ranch', caption: 'Spa bathrooms' },",
  "  { name: 'balloon-2', alt: 'Hot air balloon flight at sunrise', caption: 'Hot air balloon' },",
  "  { name: 'nightatv-3', alt: 'Night ATV trail at Acacia Ranch', caption: 'Night ATV drive' },",
  "  { name: 'eternal-3', alt: 'Private celebration dinner at Acacia Ranch', caption: 'Celebrations' },",
];
if (i >= 0) {
  lines.splice(i + 1, 0, ...insert);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
