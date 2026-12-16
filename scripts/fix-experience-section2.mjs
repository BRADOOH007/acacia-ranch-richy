import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const anchor = lines.findIndex(l => l.trim().startsWith('<section class="section section--tight section--sand">'));
console.log('anchor', anchor + 1);
const insert = [
  '  <section class="section section--sand">',
  '    <div class="container split">',
  '      <div class="art reveal">',
  '        <div class="art__media">',
  '          <Photo',
  '            name="suite-wide"',
  '            alt="Suite with stone fireplace, open bathtub and views of the lawn"',
  '            widths={[480, 800, 1200]}',
  '            sizes="(max-width: 1024px) 100vw, 48vw"',
  '          />',
  '        </div>',
  '        <p class="art__caption">Acacia Ranch — Beyond Luxury. Beyond Expectations.</p>',
  '      </div>',
  '      <div class="reveal reveal-delay-1">',
  '        <p class="eyebrow">The Acacia experience</p>',
  '        <h2>A destination unlike any other</h2>',
  '        <p class="lead mt-3">',
  '          At Acacia Ranch, luxury is more than accommodation — it is a feeling, an experience,',
  '          and a collection of unforgettable moments.',
  '        </p>',
  '        <p>',
  '          Wake up to magnificent mountain views, indulge in the privacy of your own luxury suite,',
  '          discover the beauty of the surrounding wilderness, and enjoy exceptional culinary',
  '          experiences beneath the African sky.',
  '        </p>',
  '        <p>',
  '          Every stay is an invitation to reconnect with nature, celebrate life\'s finest moments,',
  '          and experience the extraordinary.',
  '        </p>',
  '        <div class="actions mt-4">',
  '          <a class="btn" href="/reserve/">Reserve your stay</a>',
  '        </div>',
  '      </div>',
  '    </div>',
  '  </section>',
  '',
];
if (anchor >= 0) {
  lines.splice(anchor, 0, ...insert);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
