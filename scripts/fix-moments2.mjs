import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const anchor = lines.findIndex(l => l.includes('eyebrow="Gallery"'));
console.log('gallery anchor', anchor + 1);
// walk back to find the <section> start
let i = anchor;
while (i > 0 && !lines[i].trim().startsWith('<section')) i--;
console.log('section start', i + 1, lines[i].trim());
const insert = [
  '  <section class="section">',
  '    <div class="container">',
  '      <SectionHead',
  '        eyebrow="Your escape, your way"',
  '        title="Made for life\'s finest moments"',
  '        intro="Romantic getaways, family retreats, celebrations and adventure — every stay shaped around the reason you came."',
  '        center',
  '      />',
  '      <div class="grid grid--4 mt-4">',
  '        <article class="mini-card reveal">',
  '          <p class="micro gold">Romance</p>',
  '          <h3 class="mt-2">Romantic getaways</h3>',
  '          <p class="mt-2">Private suites, candlelit dinners and a jacuzzi with a view.</p>',
  '        </article>',
  '        <article class="mini-card reveal reveal-delay-1">',
  '          <p class="micro gold">Family</p>',
  '          <h3 class="mt-2">Family retreats</h3>',
  '          <p class="mt-2">Generous suites, twelve kids\' activities and space for everyone.</p>',
  '        </article>',
  '        <article class="mini-card reveal reveal-delay-2">',
  '          <p class="micro gold">Occasion</p>',
  '          <h3 class="mt-2">Celebrations</h3>',
  '          <p class="mt-2">Birthdays, anniversaries and honeymoons, arranged end to end.</p>',
  '        </article>',
  '        <article class="mini-card reveal reveal-delay-3">',
  '          <p class="micro gold">Adventure</p>',
  '          <h3 class="mt-2">Adventure</h3>',
  '          <p class="mt-2">Balloon flights, game drives, night ATV trails and more.</p>',
  '        </article>',
  '      </div>',
  '    </div>',
  '  </section>',
  '',
];
if (i >= 0) {
  lines.splice(i, 0, ...insert);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
