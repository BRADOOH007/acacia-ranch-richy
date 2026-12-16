import { transform } from '@astrojs/compiler';
for (const opts of [{}, { smartypants: false }]) {
  const r = await transform("<p>couples' photography</p>", opts);
  console.log(JSON.stringify(opts), r.code.slice(r.code.indexOf('return')));
}
