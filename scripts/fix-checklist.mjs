import fs from 'node:fs';
const p = 'src/pages/index.astro';
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
// line 349 (1-based) index 348 is "        </div>" -> change to "        </ul>"
if (lines[348].trim() === '</div>') {
  lines[348] = '        </ul>';
  fs.writeFileSync(p, lines.join('\n'));
  console.log('done');
} else {
  console.log('unexpected:', JSON.stringify(lines[348]));
}
