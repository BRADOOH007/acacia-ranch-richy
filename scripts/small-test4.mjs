import { transform } from '@astrojs/compiler';
const cases = {
  interp: `---\nconst v = 'x';\n---\n<table><tbody><tr><td>KES 500 <small>${'{v}'}</small></td></tr></tbody></table>\n<div>after</div>`,
  interp2: `---\nconst v = 'x';\n---\n<table><tbody><tr><td><small>${'{v}'}</small></td></tr></tbody></table>\n<div>after</div>`,
  nested: `---\nconst v = 'x';\n---\n<table><tbody>${'{items.map((i) => (`}<tr><td><small>${'{v}'}</small></td></tr>${'))}'}</tbody></table>\n<div>after</div>`,
};
for (const [name, src] of Object.entries(cases)) {
  const r = await transform(src);
  const c = r.code;
  console.log(name, '=>', c.slice(c.indexOf('return'), c.indexOf('return') + 450).replace(/\n\s*/g, ' '));
}
