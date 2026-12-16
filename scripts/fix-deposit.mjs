import fs from 'node:fs';
const p = 'src/pages/book.astro';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(
  '<p class="mt-2">Bookings are confirmed on WhatsApp once payment is received via M-Pesa.</p>',
  '<p class="mt-2">A 50% deposit confirms the booking; the balance is due before arrival. Payment is via M-Pesa.</p>'
);
s = s.replace(
  '<p>We confirm availability and send a booking summary. Once payment is received via M-Pesa, the booking is confirmed on WhatsApp. This website does not take payments.</p>',
  '<p>We confirm availability and send a booking summary. A 50% deposit confirms the booking; the balance is due before arrival. Payment is via M-Pesa. This website does not take payments.</p>'
);
s = s.replace(
  'This form opens WhatsApp with your request written out. Nothing is sent until you press\n            send there. No payment is taken on this website.',
  'This form opens WhatsApp with your request written out. Nothing is sent until you press\n            send there. No payment is taken on this website. A 50% deposit confirms your booking.'
);
fs.writeFileSync(p, s);
console.log('done');
// verify
const l = fs.readFileSync(p,'utf8');
console.log('deposit mentions:', (l.match(/50% deposit/g)||[]).length);
