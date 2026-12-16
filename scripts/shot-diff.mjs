import fs from 'node:fs/promises';
import sharp from 'sharp';

const prefix = process.argv[2] ?? 'orig2';
const other = process.argv[3] ?? 'local2';
const count = Number(process.argv[4] ?? 30);
const rows = [];
for (let i = 1; i <= count; i += 1) {
  const name = `${String(i).padStart(2, '0')}.png`;
  const aPath = `.shots/${prefix}-${name}`;
  const bPath = `.shots/${other}-${name}`;
  try {
    await fs.access(aPath);
    await fs.access(bPath);
  } catch {
    continue;
  }
  const [a, b] = await Promise.all([
    sharp(aPath).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
    sharp(bPath).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
  ]);
  const len = Math.min(a.data.length, b.data.length);
  let changed = 0;
  let sum = 0;
  let max = 0;
  for (let p = 0; p < len; p += 3) {
    const d = Math.abs(a.data[p] - b.data[p]) + Math.abs(a.data[p + 1] - b.data[p + 1]) + Math.abs(a.data[p + 2] - b.data[p + 2]);
    if (d > 24) changed += 1;
    sum += d;
    if (d > max) max = d;
  }
  const pixels = len / 3;
  rows.push({
    frame: i,
    changedPct: +((changed / pixels) * 100).toFixed(2),
    meanRGBdelta: +(sum / pixels).toFixed(2),
    maxRGBdelta: max,
  });
}
console.table(rows);
