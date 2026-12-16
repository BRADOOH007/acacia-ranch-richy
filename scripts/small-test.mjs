import { transform } from '@astrojs/compiler';
const cases = {
  plain: `<table><tbody><tr><td><small>Activity</small></td><td><small>Price</small></td></tr></tbody></table><div>after</div>`,
  expr: `<table><tbody><tr><td>{'<small>x</small>'}</td><td>KES 500 <small>≈ $4</small></td></tr></tbody></table><div>after</div>`,
  br: `<table><tbody><tr><td>KES 500 <small>≈ $4</small></td></tr></tbody></table><div><b>Title</b><br /><span>Text</span></div><div>after</div>`,
};
for (const [name, src] of Object.entries(cases)) {
  const r = await transform(src);
  const c = r.code.replace(/\$\$render`/g, '');
  const i = c.indexOf('return');
  console.log(name, '=>', c.slice(i, i + 500).replace(/\n\s*/g, ' '));
}
