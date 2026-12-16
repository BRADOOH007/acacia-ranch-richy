/**
 * Generates public/favicon.ico (16/32/48, PNG-compressed) from public/favicon.png
 * and public/apple-touch-icon.png (180x180) from public/logo.png.
 * Run: node scripts/make-favicon.mjs
 */
import fs from 'node:fs';
import sharp from 'sharp';

const sizes = [16, 32, 48];
const pngs = [];
for (const size of sizes) {
  pngs.push({ size, data: await sharp('public/favicon.png').resize(size, size).png().toBuffer() });
}

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);

let offset = 6 + pngs.length * 16;
const entries = [];
for (const { size, data } of pngs) {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(data.length, 8);
  entry.writeUInt32LE(offset, 12);
  entries.push(entry);
  offset += data.length;
}

fs.writeFileSync('public/favicon.ico', Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]));
await sharp('public/logo.png').resize(180, 180, { fit: 'cover', position: 'centre' }).png().toFile('public/apple-touch-icon.png');
console.log('favicon.ico:', sizes.join('/'), '| apple-touch-icon.png: 180x180');
