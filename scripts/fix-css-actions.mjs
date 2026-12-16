import fs from 'node:fs';
const p = 'src/styles/global.css';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const i = lines.findIndex(l => l.trim() === '.suite-card__meta {');
console.log('found', i + 1);
// find closing brace
let j = i;
while (j < lines.length && lines[j].trim() !== '}') j++;
// insert after closing brace
const insert = ['', '.suite-card__actions {', '  display: inline-flex;', '  gap: 1rem;', '}'];
lines.splice(j + 1, 0, ...insert);
fs.writeFileSync(p, lines.join('\n'));
console.log('done');
