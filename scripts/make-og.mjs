/**
 * Generates the Open Graph / social sharing images in public/og.
 * Run: node scripts/make-og.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const imagesDir = path.join(root, 'src/assets/images');
const outDir = path.join(root, 'public/og');

const W = 1200;
const H = 630;

const cards = [
  {
    file: 'default.jpg',
    photo: 'royal-1',
    eyebrow: 'NARO MORU · LAIKIPIA · KENYA',
    lines: ['Beyond luxury.', 'Beyond expectations.'],
    sub: 'A private ranch retreat beneath Mount Kenya',
  },
  {
    file: 'stay.jpg',
    photo: 'suite-wide',
    eyebrow: 'STAY',
    lines: ['Six suites.', 'Six ways to stay.'],
    sub: 'Half board from KES 16,200 per night',
  },
  {
    file: 'experiences.jpg',
    photo: 'balloon-1',
    eyebrow: 'EXPERIENCES',
    lines: ['Adventure,', 'gently paced.'],
    sub: 'Balloon flights, game drives and ranch experiences',
  },
  {
    file: 'celebrations.jpg',
    photo: 'bday-2',
    eyebrow: 'CELEBRATIONS',
    lines: ['Make the occasion', 'the reason for the trip.'],
    sub: 'Birthdays, anniversaries and honeymoons',
  },
  {
    file: 'arrivals.jpg',
    photo: 'romsky-2',
    eyebrow: 'ARRIVALS',
    lines: ['Arrive as if the holiday', 'has already begun.'],
    sub: 'Helicopter, VIP road and private transfers',
  },
  {
    file: 'team-building.jpg',
    photo: 'teamult-2',
    eyebrow: 'TEAM BUILDING',
    lines: ['A day out of', 'the ordinary.'],
    sub: 'Corporate and group retreats in Laikipia',
  },
  {
    file: 'journal.jpg',
    photo: 'gamedrive-2',
    eyebrow: 'THE JOURNAL',
    lines: ['Notes from', 'Laikipia.'],
    sub: 'Guides to the landscape and the journey',
  },
  {
    file: 'gallery.jpg',
    photo: 'jacuzzi',
    eyebrow: 'GALLERY',
    lines: ['A sense of', 'the place.'],
    sub: 'Suites, celebrations, experiences and skies',
  },
  {
    file: 'about.jpg',
    photo: 'giraffe-zebra',
    eyebrow: 'ABOUT THE RANCH',
    lines: ['A place with', 'space in it.'],
    sub: 'Private, considered, quietly exceptional',
  },
  {
    file: 'contact.jpg',
    photo: 'deck',
    eyebrow: 'CONTACT',
    lines: ["Let's plan", 'the stay.'],
    sub: '0754677223 · WhatsApp',
  },
  {
    file: 'book.jpg',
    photo: 'royal-6',
    eyebrow: 'BOOKING',
    lines: ['Check', 'availability.'],
    sub: 'Send your dates — we confirm on WhatsApp',
  },
  {
    file: 'faq.jpg',
    photo: 'fireplace-swing',
    eyebrow: 'GOOD TO KNOW',
    lines: ['Questions,', 'answered.'],
    sub: 'Everything worth knowing before you arrive',
  },
];

const escaped = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const titleSize = (lines) => {
  const longest = Math.max(...lines.map((line) => line.length));
  if (longest <= 14) return 82;
  if (longest <= 17) return 74;
  if (longest <= 21) return 66;
  if (longest <= 25) return 58;
  return 52;
};

async function circularLogo(size) {
  const logo = await sharp(path.join(root, 'public/logo.png')).resize(size, size).toBuffer();
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${
      size / 2
    }" r="${size / 2}" fill="#fff"/></svg>`,
  );
  return sharp(logo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}

async function build(card) {
  const source = path.join(imagesDir, `${card.photo}.jpg`);
  const photo = await sharp(source).resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer();

  const size = titleSize(card.lines);
  const lineHeight = Math.round(size * 1.06);
  const blockHeight = 74 + 30 + card.lines.length * lineHeight + 40;
  const startY = Math.round((H - blockHeight) / 2) + 40;

  const textSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#140f0b" stop-opacity="0.90"/>
      <stop offset="46%" stop-color="#140f0b" stop-opacity="0.62"/>
      <stop offset="78%" stop-color="#140f0b" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#140f0b" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
      <stop offset="55%" stop-color="#140f0b" stop-opacity="0"/>
      <stop offset="100%" stop-color="#140f0b" stop-opacity="0.55"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#shade)"/>
  <rect width="${W}" height="${H}" fill="url(#base)"/>
  <rect x="80" y="${startY - 44}" width="46" height="2" fill="#c8a76a"/>
  <text x="80" y="${startY}" font-family="Segoe UI, Arial, sans-serif" font-size="17" letter-spacing="4.6" fill="#d9bd84">${escaped(
    card.eyebrow,
  )}</text>
  ${card.lines
    .map(
      (line, index) =>
        `<text x="78" y="${
          startY + 78 + index * lineHeight
        }" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" fill="#f7f1e6">${escaped(
          line,
        )}</text>`,
    )
    .join('\n  ')}
  <text x="80" y="${
    startY + 78 + card.lines.length * lineHeight + 6
  }" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#e2d7c7">${escaped(card.sub)}</text>
  <text x="${W - 80}" y="${H - 44}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="17" letter-spacing="2.4" fill="#efe6d8" opacity="0.82">ACACIARANCH.CO.KE</text>
</svg>`;

  const logo = await circularLogo(72);

  await sharp(photo)
    .composite([
      { input: Buffer.from(textSvg), top: 0, left: 0 },
      { input: logo, top: 74, left: 80 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(outDir, card.file));

  const meta = await sharp(path.join(outDir, card.file)).metadata();
  console.log(`${card.file}  ${meta.width}x${meta.height}  ${Math.round(meta.size / 1024)} KB`);
}

await fs.mkdir(outDir, { recursive: true });
for (const card of cards) {
  await build(card);
}
