import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const imagesDir = path.join(root, 'src/assets/images');
const available = new Set(
  fs
    .readdirSync(imagesDir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => f.replace(/\.(jpe?g|png|webp)$/i, '')),
);

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(astro|ts)$/.test(entry.name) && !full.includes('lib/images.ts')) files.push(full);
  }
};
walk(path.join(root, 'src'));

const patterns = [
  /name="([a-z0-9-]+)"/g,
  /image="([a-z0-9-]+)"/g,
  /image:\s*'([a-z0-9-]+)'/g,
  /name:\s*'([a-z0-9-]+)'/g,
  /^\s*'([a-z0-9-]+)',?$/gm,
];

const unknown = new Map();
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of patterns) {
    pattern.lastIndex = 0;
    let match;
    while ((match = pattern.exec(text))) {
      const name = match[1];
      if (name.length < 3 || !/\d|-/.test(name)) continue;
      if (!available.has(name)) {
        const rel = path.relative(root, file);
        if (!unknown.has(name)) unknown.set(name, new Set());
        unknown.get(name).add(rel);
      }
    }
  }
}

for (const [name, where] of [...unknown].sort()) {
  console.log(`${name}  <-  ${[...where].join(', ')}`);
}
console.log(`\n${unknown.size} unknown image names`);
