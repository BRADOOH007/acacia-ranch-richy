import fs from 'node:fs';

const alts = {
  'pages/about.astro': 'imageAlt="Fire pit and swing beside the pond at Acacia Ranch"',
  'pages/arrivals/helicopter.astro': 'imageAlt="Helicopter arrival at Acacia Ranch"',
  'pages/arrivals/index.astro': 'imageAlt="Helicopter above the Kenyan landscape"',
  'pages/arrivals/transfers.astro': 'imageAlt="Private safari vehicle at Acacia Ranch"',
  'pages/arrivals/vip-road.astro': 'imageAlt="VIP road convoy near Acacia Ranch"',
  'pages/celebrations/index.astro': 'imageAlt="Celebration setup at Acacia Ranch"',
  'pages/celebrations/[category]/[slug].astro': 'imageAlt={`${pkg.name} celebration at Acacia Ranch`}',
  'pages/celebrations/[category].astro': 'imageAlt={`${category.name} at Acacia Ranch`}',
  'pages/dining.astro': 'imageAlt="Fireplace and swing at Acacia Ranch"',
  'pages/experiences/game-drives.astro': 'imageAlt="Safari vehicle on a game drive near Acacia Ranch"',
  'pages/experiences/index.astro': 'imageAlt="Night ATV ride at Acacia Ranch"',
  'pages/experiences/[slug].astro': 'imageAlt={`${experience.name} at Acacia Ranch`}',
  'pages/faq.astro': 'imageAlt="The deck at Acacia Ranch"',
  'pages/gallery.astro': 'imageAlt="Suite deck and hillside views at Acacia Ranch"',
  'pages/journal/index.astro': 'imageAlt="Stone fireplace and open doors at Acacia Ranch"',
  'pages/journal/[slug].astro': 'imageAlt="Suite interior at Acacia Ranch"',
  'pages/kids.astro': 'imageAlt="Heated swimming pool at Acacia Ranch"',
  'pages/stay/index.astro': 'imageAlt="Private jacuzzi at Acacia Ranch"',
  'pages/stay/[slug].astro': 'imageAlt={`${suite.shortName} at Acacia Ranch`}',
  'pages/team-building.astro': 'imageAlt="Team building activities at Acacia Ranch"',
};

for (const [file, alt] of Object.entries(alts)) {
  const text = fs.readFileSync(`src/${file}`, 'utf8');
  let done = false;
  const updated = text.replace(/<CtaBand\b[\s\S]*?\/>/g, (tag) => {
    if (done || /\bimageAlt\s*=/.test(tag)) return tag;
    done = true;
    return tag.replace(/\s*\/>$/, ` ${alt} />`);
  });
  if (!done) throw new Error(`No CtaBand tag found in ${file}`);
  fs.writeFileSync(`src/${file}`, updated);
  console.log(file);
}
