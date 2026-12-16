import fs from 'node:fs';
const p = 'src/components/SuiteCard.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace('<span class="suite-card__badge">', '<span class="suite-card__badge" aria-hidden="true">');
s = s.replace('<span class="suite-card__price">', '<span class="suite-card__price" aria-hidden="true">');
fs.writeFileSync(p, s);
console.log('done');
