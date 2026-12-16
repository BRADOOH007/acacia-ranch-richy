import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const anchor = lines.findIndex(l => l.trim().startsWith('<CtaBand'));
console.log('anchor', anchor + 1);
const insert = [
  '  <section class="section section--dark">',
  '    <div class="container container-narrow" style="text-align:center">',
  '      <p class="eyebrow" style="justify-content:center">Acacia Ranch signature promise</p>',
  '      <p class="lead" style="margin-inline:auto">',
  '        From a graceful romantic escape to a presidential grand arrival, every journey is designed to',
  '        feel extraordinary. The difference is not simply how you travel, but how you are welcomed,',
  '        celebrated and remembered.',
  '      </p>',
  '    </div>',
  '  </section>',
  '',
];
if (anchor >= 0) {
  lines.splice(anchor, 0, ...insert);
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
}
