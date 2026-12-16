const base = 'https://acaciaranch.pages.dev';
const [home, book] = await Promise.all([
  fetch(`${base}/`).then((r) => r.text()),
  fetch(`${base}/book/`).then((r) => r.text()),
]);
console.log({
  homeBookCTA: home.includes('Book Your Stay'),
  homeHasReserve: /reserve|reservation/i.test(home),
  bookHasDeposit: book.includes('50% deposit'),
  bookMessageField: book.includes('name="message"'),
  bookOG: book.includes('/og/book.jpg'),
});
