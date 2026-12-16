import fs from 'node:fs';
const css = fs.readFileSync('reference/original-1.css', 'utf8');
let pretty = css.replace(/\}/g, '}\n');
pretty = pretty.replace(/(@media[^{]+)\{/g, '\n$1{\n');
fs.writeFileSync('reference/original-home.css', pretty);
console.log('lines', pretty.split('\n').length, 'chars', css.length);
