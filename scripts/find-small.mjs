import fs from 'node:fs';
const h = fs.readFileSync('dist/index.html', 'utf8');
const i = h.indexOf('class="bday team"');
console.log('team at', i);
console.log(JSON.stringify(h.slice(i - 1500, i + 80)));
