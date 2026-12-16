import fs from 'node:fs';
const p = 'src/styles/global.css';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(/--gold: #b08a4f;/, '--gold: #a07a44;');
s = s.replace(/--gold-deep: #96733d;/, '--gold-deep: #7a5f33;');
fs.writeFileSync(p, s);
console.log('done');
