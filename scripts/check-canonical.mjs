const base = process.argv[2] ?? 'https://acaciaranch.co.ke';
for (const path of ['/', '/book/', '/stay/', '/sitemap-index.xml', '/robots.txt']) {
  const response = await fetch(`${base}${path}`);
  const text = await response.text();
  if (path.endsWith('.xml') || path.endsWith('.txt')) {
    console.log(path, response.status, { hasOldDomain: text.includes('acaciaranch.co.ke'), hasNewDomain: text.includes('acaciaranch.co.ke') });
    continue;
  }
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? null;
  const ogUrl = text.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? null;
  console.log(path, response.status, { canonical, ogUrl, hasOldDomain: text.includes('acaciaranch.co.ke') });
}
