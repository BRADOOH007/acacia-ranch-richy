import fs from 'node:fs';
const p = 'src/styles/global.css';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim() === 'background: var(--gold);') {
    if (lines[i + 1].trim() === 'color: var(--ink) !important;') {
      lines[i + 1] = '  color: #000000 !important;';
      console.log('changed at', i + 2);
    }
  }
}
fs.writeFileSync(p, lines.join('\n'));
console.log('done');
