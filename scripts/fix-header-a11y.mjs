import fs from 'node:fs';
const p = 'src/components/Header.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(/aria-label="Acacia Ranch · Laikipia"/g, '');
s = s.replace(/alt=\{`\$\{site\.name\} logo`\}/g, 'alt=""');
fs.writeFileSync(p, s);
console.log('done');
