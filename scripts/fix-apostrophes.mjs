import fs from 'node:fs';
import path from 'node:path';

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(astro|ts|js)$/.test(entry.name)) files.push(p);
  }
};
walk('src');
let count = 0;
for (const file of files) {
  const before = fs.readFileSync(file, 'utf8');
  if (!before.includes('’')) continue;
  const after = before.replaceAll('’', "\\'");
  fs.writeFileSync(file, after);
  count += (before.match(/’/g) || []).length;
  console.log(file);
}
console.log('replaced', count);
