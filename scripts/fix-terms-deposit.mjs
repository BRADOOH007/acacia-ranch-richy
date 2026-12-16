import fs from 'node:fs';
const p = 'src/pages/policies/terms.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(
  'Payment is made by M-Pesa using the details shared with your booking summary. Please do not\n          send money to any other number without confirming it with the ranch first.',
  'Payment is made by M-Pesa using the details shared with your booking summary. A 50% deposit\n          confirms the booking; the balance is due before arrival. Please do not send money to any other\n          number without confirming it with the ranch first.'
);
fs.writeFileSync(p, s);
console.log('done');
