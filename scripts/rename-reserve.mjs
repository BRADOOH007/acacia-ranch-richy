import fs from 'node:fs';
import path from 'node:path';

const root = 'src';
const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(astro|ts)$/.test(e.name)) files.push(f);
  }
};
walk(root);

const replacements = [
  ['/reserve/', '/book/'],
  ['Reserve Your Stay', 'Book Your Stay'],
  ['Reserve your stay', 'Book your stay'],
  ['Reserve your Stay', 'Book your stay'],
  ['Reservations', 'Bookings'],
  ['Reservation', 'Booking'],
  ['reservation', 'booking'],
  ['Reserve', 'Book'],
];

for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  for (const [a, b] of replacements) {
    s = s.split(a).join(b);
  }
  if (s !== before) {
    fs.writeFileSync(f, s);
    console.log('updated', f);
  }
}
console.log('done');
