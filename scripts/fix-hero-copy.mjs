import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
// replace lines 69..82 (1-based) indices 68..81
const newBlock = [
  '        <p class="hero__kicker">An exclusive luxury retreat in the heart of Laikipia, Kenya</p>',
  '        <h1>',
  '          Welcome to Acacia Ranch.',
  '          <em>Beyond Luxury. Beyond Expectations.</em>',
  '        </h1>',
  '        <p class="hero__tag">Where Luxury Meets the Untamed Beauty of Nature</p>',
  '        <p class="hero__lead">',
  '          Discover a world where breathtaking landscapes, refined elegance, and exceptional hospitality',
  '          come together to create an extraordinary escape.',
  '        </p>',
  '        <div class="actions">',
  '          <a class="btn" href="/about/">Discover your escape</a>',
  '          <a class="btn btn--ghost" href="/stay/">Explore our suites</a>',
  '          <a class="btn btn--ghost" href="/reserve/">Reserve your stay</a>',
  '        </div>',
];
const start = 68; // index of line 69
const end = 82; // index after line 82 (exclusive) -> lines[68..81]
lines.splice(start, end - start, ...newBlock);
fs.writeFileSync(p, lines.join('\n'));
console.log('done');
