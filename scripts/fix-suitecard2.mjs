import fs from 'node:fs';
const p = 'src/components/SuiteCard.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const i = lines.findIndex(l => l.trim() === '<a class="link-arrow" href={href}>Explore</a>');
console.log('found', i + 1);
if (i >= 0) {
  lines[i] = '      <span class="suite-card__actions">';
  lines.splice(i + 1, 0,
    '        <a class="link-arrow" href={href}>Explore</a>',
    '        <a class="link-arrow" href={`/reserve/?suite=${suite.slug}`}>Reserve</a>',
    '      </span>',
  );
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
