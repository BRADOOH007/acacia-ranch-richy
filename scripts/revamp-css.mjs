import fs from 'node:fs';
const p = 'src/styles/global.css';
let s = fs.readFileSync(p, 'utf8');

// Update :root variables (first occurrence block)
const vars = {
  '--cream': '#f7f2ea',
  '--cream-2': '#f0e9dd',
  '--sand': '#ece2d3',
  '--sand-deep': '#ddd0bb',
  '--ink': '#2a231d',
  '--ink-2': '#3b2f26',
  '--muted': '#7a6a5c',
  '--dark': '#3b2f26',
  '--gold': '#b98f5a',
  '--gold-deep': '#96733d',
  '--gold-soft': '#d4b896',
  '--clay': '#b98f5a',
};
for (const [k, v] of Object.entries(vars)) {
  // replace first occurrence of "  --var: #old;" 
  const re = new RegExp(`(  ${k.replace(/-/g,'\\-')}:\\s*)#[0-9a-fA-F]{3,8};`);
  s = s.replace(re, `$1${v};`);
}

// Update .btn block
s = s.replace(
  /(\.btn \{\n(?:.*\n)*?  min-height: )50px;/,
  '$138px;'
);
// font-size 0.68rem -> 0.74rem
s = s.replace(
  /(\.btn \{\n(?:.*\n)*?  font-size: )0\.68rem;/,
  '$10.74rem;'
);
// letter-spacing 0.22em -> 0.11em
s = s.replace(
  /(\.btn \{\n(?:.*\n)*?  letter-spacing: )0\.22em;/,
  '$10.11em;'
);
// padding 0.95rem 1.7rem -> 0.8125rem 1.75rem
s = s.replace(
  /(\.btn \{\n(?:.*\n)*?  padding: )0\.95rem 1\.7rem;/,
  '$10.8125rem 1.75rem;'
);
// border-radius none: remove any border-radius in .btn (none exists) - ensure 0
// color back to white
const btnColorRe = /(\.btn \{\n(?:.*\n)*?  color: )#[0-9a-fA-F]{6} !important;/;
s = s.replace(btnColorRe, '$1var(--white) !important;');

// border 1px solid var(--gold) keep; border-radius add 0
s = s.replace(
  /(\.btn \{\n(?:.*\n)*?  border: 1px solid var\(--gold\);)/,
  '$1\n  border-radius: 0;'
);

fs.writeFileSync(p, s);
console.log('done');
// verify
const btnBlock = s.match(/\.btn \{[\s\S]*?\n\}/);
console.log(btnBlock ? btnBlock[0] : 'NOT FOUND');
