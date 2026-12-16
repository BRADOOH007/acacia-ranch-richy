const base = process.argv[2] ?? 'https://acaciaranch.co.ke';
for (const path of ['/', '/book/', '/sitemap-index.xml', '/og/book.jpg']) {
  try {
    const response = await fetch(`${base}${path}`, { redirect: 'follow' });
    const body = await response.arrayBuffer();
    const text = path.endsWith('.xml') || path.endsWith('.jpg') ? '' : Buffer.from(body).toString('utf8');
    console.log(path, response.status, response.url === `${base}${path}` ? '' : `-> ${response.url}`);
    if (path === '/') {
      console.log({
        bookCTA: text.includes('Book Your Stay'),
        hasReserve: /reserve|reservation/i.test(text),
      });
    }
    if (path === '/book/') {
      console.log({
        deposit: text.includes('50% deposit'),
        messageField: text.includes('name="message"'),
        ogBook: text.includes('/og/book.jpg'),
      });
    }
  } catch (error) {
    console.log(path, 'ERROR', error.message);
  }
}
