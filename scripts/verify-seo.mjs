import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const expectedOrigin = 'https://acaciaranch.co.ke';
const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.html') && entry.name !== '404.html') files.push(p);
  }
};
walk(root);

const pick = (html, re) => html.match(re)?.[1]?.trim() ?? '';
const issues = [];
const titles = new Map();
const descriptions = new Map();
let jsonLdPages = 0;
let missingAlt = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = file.replace(/^dist[\\/]/, '').replace(/index\.html$/, '') || '/';
  const title = pick(html, /<title>(.*?)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const robots = pick(html, /<meta name="robots" content="([^"]*)"/);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (ld.length) jsonLdPages += 1;
  for (const block of ld) {
    try { JSON.parse(block[1].replace(/&quot;/g, '"')); }
    catch (e) { issues.push(`${rel}: invalid JSON-LD`); }
  }
  if (!title || title.length < 20 || title.length > 70) issues.push(`${rel}: title length ${title.length}`);
  if (!desc || desc.length < 60 || desc.length > 170) issues.push(`${rel}: description length ${desc.length}`);
  if (!canonical) issues.push(`${rel}: no canonical`);
  else if (!canonical.startsWith(`${expectedOrigin}/`)) issues.push(`${rel}: canonical host ${canonical}`);
  if (!html.includes(`property="og:url" content="${expectedOrigin}/`)) issues.push(`${rel}: og:url host`);
  if (robots.includes('noindex')) issues.push(`${rel}: noindex`);
  if (h1 !== 1) issues.push(`${rel}: h1 count ${h1}`);
  if (!html.includes('property="og:title"')) issues.push(`${rel}: no og:title`);
  if (!html.includes('property="og:image"')) issues.push(`${rel}: no og:image`);
  if (!html.includes('name="twitter:card"')) issues.push(`${rel}: no twitter:card`);
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const img of imgs) if (!/\balt="/.test(img)) missingAlt += 1;
  if (!titles.has(title)) titles.set(title, []);
  titles.get(title).push(rel);
  if (!descriptions.has(desc)) descriptions.set(desc, []);
  descriptions.get(desc).push(rel);
}

const dupTitles = [...titles.entries()].filter(([, v]) => v.length > 1);
const dupDescs = [...descriptions.entries()].filter(([, v]) => v.length > 1);
const map = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
const sitemapUrls = (map.match(/<loc>/g) || []).length;
const badSitemapUrls = [...map.matchAll(/<loc>([^<]*)<\/loc>/g)]
  .map((m) => m[1])
  .filter((url) => !url.startsWith(`${expectedOrigin}/`));
const robotsTxt = fs.readFileSync('dist/robots.txt', 'utf8');

console.log('pages audited:', files.length);
console.log('pages with JSON-LD:', jsonLdPages);
console.log('sitemap URLs:', sitemapUrls, 'wrong host:', badSitemapUrls.length);
if (badSitemapUrls.length) console.log(badSitemapUrls.slice(0, 5).join('\n'));
console.log('robots.txt references sitemap:', robotsTxt.includes('sitemap-index.xml'));
console.log('images missing alt attribute:', missingAlt);
console.log('duplicate titles:', dupTitles.length);
console.log('duplicate descriptions:', dupDescs.length);
console.log('issues:', issues.length);
if (issues.length) console.log(issues.slice(0, 30).join('\n'));
if (dupTitles.length) console.log('\nDuplicate title examples:\n' + dupTitles.slice(0, 5).map(([t, v]) => `${v.join(', ')} => ${t}`).join('\n'));
if (dupDescs.length) console.log('\nDuplicate description examples:\n' + dupDescs.slice(0, 5).map(([d, v]) => `${v.join(', ')} => ${d.slice(0, 80)}`).join('\n'));
process.exit(issues.length || dupTitles.length || dupDescs.length || badSitemapUrls.length || sitemapUrls !== files.length ? 1 : 0);
