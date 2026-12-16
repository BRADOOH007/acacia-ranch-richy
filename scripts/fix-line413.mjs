import fs from 'node:fs';
const p = 'src/pages/book.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(
  "      'A 50% deposit is payable on confirmation; the balance is due before arrival.',\\n      'Kindly confirm availability and the final quote. Thank you.',",
  "      'A 50% deposit is payable on confirmation; the balance is due before arrival.',\n      'Kindly confirm availability and the final quote. Thank you.',"
);
fs.writeFileSync(p, s);
console.log('done');
const l = fs.readFileSync(p,'utf8');
const i = l.split(/\r?\n/).findIndex(x=>x.includes("50% deposit is payable"));
console.log('line', i+1, JSON.stringify(l.split(/\r?\n/)[i]));
console.log('next', JSON.stringify(l.split(/\r?\n/)[i+1]));
