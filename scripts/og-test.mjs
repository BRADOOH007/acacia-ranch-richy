import sharp from 'sharp';

const svg = `<svg width="600" height="200" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="200" fill="#ffffff"/>
  <text x="30" y="120" font-family="Georgia, serif" font-size="64" fill="#000000">Value test</text>
</svg>`;

const out = await sharp(Buffer.from(svg)).png().toBuffer();
const stats = await sharp(out).stats();
console.log(JSON.stringify(stats.channels.map((c) => ({ min: c.min, max: c.max, mean: c.mean }))));
