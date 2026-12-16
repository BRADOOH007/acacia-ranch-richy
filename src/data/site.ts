export const site = {
  name: 'Acacia Ranch',
  legalName: 'Acacia Ranch',
  tagline: 'Beyond Luxury. Beyond Expectations.',
  description:
    'An exclusive luxury retreat in Naro Moru, Laikipia. Six levels of suites, private Jacuzzis, wildlife encounters, helicopter arrivals and curated celebrations beneath Mount Kenya.',
  url: 'https://acaciaranch.co.ke',
  locale: 'en_KE',
  lang: 'en-KE',
  phone: '0754677223',
  phoneDisplay: '0754677223',
  whatsapp: '254754677223',
  location: 'Naro Moru, Laikipia County, Kenya',
  region: 'Laikipia',
  country: 'Kenya',
  priceRange: 'KES 16,200 – KES 300,000',
  currency: 'KES',
  mapNote: 'Naro Moru, Laikipia County — in the Mount Kenya region, north of Nairobi.',
  amenities: [
    'Private Jacuzzis',
    'Indoor swimming pool',
    'Fully equipped gym',
    'High-speed Starlink Wi-Fi',
    'Netflix, DStv Premium & Prime Video',
    'Spa massage voucher',
    'Giraffe & zebra breakfast experience',
    'Guided ranch tours',
    'Wine tasting',
    'Bonfire experiences',
    'Nature walks & scenic viewpoints',
    'Seasonal fruit picking',
  ],
};

export const contact = {
  phoneHref: `tel:${site.phone}`,
  whatsappHref: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hello Acacia Ranch! I found you on your website and I would like to plan a stay. Kindly share availability and rates. Thank you.',
  )}`,
  whatsappEnquiry: (message: string) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`,
};

export type NavChild = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  {
    label: 'Stay',
    href: '/stay/',
    children: [
      { label: 'Suites & Rates', href: '/stay/', note: 'Six levels of luxury' },
      { label: 'The Presidential Residence', href: '/stay/presidential-residence/' },
      { label: 'The Royal Grand Suite', href: '/stay/royal-grand-suite/' },
      { label: 'The Skyview Penthouse', href: '/stay/skyview-penthouse-suite/' },
      { label: 'The Executive Mountain View', href: '/stay/executive-mountain-view/' },
      { label: 'The Signature Luxury Suite', href: '/stay/signature-luxury-suite/' },
      { label: 'The Deluxe Retreat Suite', href: '/stay/deluxe-retreat-suite/' },
      { label: 'Dining & Meal Plans', href: '/dining/' },
    ],
  },
  {
    label: 'Experiences',
    href: '/experiences/',
    children: [
      { label: 'All Experiences', href: '/experiences/', note: 'Adventure in the Mt. Kenya region' },
      { label: 'Game Drives', href: '/experiences/game-drives/' },
      { label: 'Night ATV Drive', href: '/experiences/night-atv-drive/' },
      { label: 'Hot Air Balloon', href: '/experiences/hot-air-balloon/' },
      { label: 'Horse Riding', href: '/experiences/horse-riding/' },
      { label: 'Archery', href: '/experiences/archery/' },
      { label: 'Zip Lining', href: '/experiences/zip-lining/' },
      { label: 'Paintball', href: '/experiences/paintball/' },
      { label: 'Bush Picnic', href: '/experiences/bush-picnic/' },
      { label: "Kids' Activities", href: '/kids/' },
    ],
  },
  {
    label: 'Celebrations',
    href: '/celebrations/',
    children: [
      { label: 'Celebrations at the Ranch', href: '/celebrations/' },
      { label: 'Birthdays', href: '/celebrations/birthdays/' },
      { label: 'Anniversaries', href: '/celebrations/anniversaries/' },
      { label: 'Honeymoons', href: '/celebrations/honeymoons/' },
    ],
  },
  {
    label: 'Arrivals',
    href: '/arrivals/',
    children: [
      { label: 'Arrivals & Transfers', href: '/arrivals/' },
      { label: 'Helicopter Arrivals', href: '/arrivals/helicopter/' },
      { label: 'VIP Road Arrivals', href: '/arrivals/vip-road/' },
      { label: 'Tourist Transfers', href: '/arrivals/transfers/' },
    ],
  },
  { label: 'Team Building', href: '/team-building/' },
  { label: 'Gallery', href: '/gallery/' },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'Our Story', href: '/about/' },
      { label: 'The Journal', href: '/journal/' },
      { label: 'Frequently Asked Questions', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];

export const footerColumns = [
  {
    title: 'Stay',
    links: [
      { label: 'Suites & Rates', href: '/stay/' },
      { label: 'The Presidential Residence', href: '/stay/presidential-residence/' },
      { label: 'The Royal Grand Suite', href: '/stay/royal-grand-suite/' },
      { label: 'The Skyview Penthouse', href: '/stay/skyview-penthouse-suite/' },
      { label: 'Dining & Meal Plans', href: '/dining/' },
    ],
  },
  {
    title: 'Experiences',
    links: [
      { label: 'All Experiences', href: '/experiences/' },
      { label: 'Game Drives', href: '/experiences/game-drives/' },
      { label: 'Hot Air Balloon', href: '/experiences/hot-air-balloon/' },
      { label: 'Night ATV Drive', href: '/experiences/night-atv-drive/' },
      { label: "Kids' Activities", href: '/kids/' },
    ],
  },
  {
    title: 'Celebrate',
    links: [
      { label: 'Celebrations', href: '/celebrations/' },
      { label: 'Birthdays', href: '/celebrations/birthdays/' },
      { label: 'Anniversaries', href: '/celebrations/anniversaries/' },
      { label: 'Honeymoons', href: '/celebrations/honeymoons/' },
      { label: 'Team Building', href: '/team-building/' },
    ],
  },
  {
    title: 'Plan',
    links: [
      { label: 'Arrivals & Transfers', href: '/arrivals/' },
      { label: 'Helicopter Arrivals', href: '/arrivals/helicopter/' },
      { label: 'The Journal', href: '/journal/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];

export const trustPoints = [
  { value: '6', label: 'Levels of suites' },
  { value: '1–4', label: 'Bedroom residences' },
  { value: '12', label: "Kids' activities" },
  { value: '5', label: 'Helicopter arrivals' },
];
