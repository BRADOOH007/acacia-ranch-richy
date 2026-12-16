import fs from 'node:fs';
const p = 'src/components/Footer.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(/<h4>\{col\.title\}<\/h4>/, '<p class="footer-col__title">{col.title}</p>');
fs.writeFileSync(p, s);
console.log('done');
