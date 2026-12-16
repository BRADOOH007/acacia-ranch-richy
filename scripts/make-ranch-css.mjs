import fs from 'node:fs';

const base = fs.readFileSync('reference/original-1.css', 'utf8');
const extra = `
/* ---- Replica extras: accessibility, focus, mobile nav, Astro images ---- */
main{display:block}
.skip-link{position:absolute;left:-9999px;top:0;z-index:200;background:var(--gold);color:#fff;padding:12px 20px;text-decoration:none;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase}
.skip-link:focus{left:16px;top:16px}
a:focus-visible,button:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.btn:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.gallery figure:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.gthumbs img:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.hero .inner h1{font-weight:500}
section .head + .levels{margin-top:0}
.levels{align-items:stretch}
.ktable .sm{color:var(--muted);font-size:.833333em}
.btn.book{background:var(--gold);border-color:var(--gold)}
.links a[aria-current="page"]{color:#fff}
header.solid .links a[aria-current="page"]{color:var(--gold)}
`;
fs.writeFileSync('src/styles/ranch.css', base + extra);
console.log('wrote src/styles/ranch.css', (base + extra).length, 'chars');
