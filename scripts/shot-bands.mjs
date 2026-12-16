import sharp from 'sharp';
const frame = Number(process.argv[2] ?? 28);
const name = `${String(frame).padStart(2, '0')}.png`;
const [a, b] = await Promise.all([
  sharp(`.shots/orig2-${name}`).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
  sharp(`.shots/local2-${name}`).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
]);
const { width, height } = a.info;
const bands = [];
for (let y0 = 0; y0 < height; y0 += 50) {
  let changed = 0;
  let total = 0;
  for (let y = y0; y < Math.min(y0 + 50, height); y += 1) {
    for (let x = 0; x < width; x += 1) {
      const p = (y * width + x) * 3;
      const d = Math.abs(a.data[p] - b.data[p]) + Math.abs(a.data[p + 1] - b.data[p + 1]) + Math.abs(a.data[p + 2] - b.data[p + 2]);
      if (d > 24) changed += 1;
      total += 1;
    }
  }
  bands.push({ y: y0, pct: +((changed / total) * 100).toFixed(1) });
}
console.table(bands.filter((b) => b.pct > 2));
