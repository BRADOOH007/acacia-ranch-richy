export type Rate = { label: string; adults: number; hb: number; fb: number };

export type Suite = {
  slug: string;
  name: string;
  shortName: string;
  level: number;
  className: string;
  image: string;
  position?: string;
  gallery: string[];
  summary: string;
  description: string;
  intro: string;
  rates: Rate[];
  rateHead: string;
  stayName: string;
  perks: boolean;
  highlights: string[];
  perfectFor: string[];
  seoTitle: string;
  seoDescription: string;
};

export const suites: Suite[] = [
  {
    slug: 'presidential-residence',
    name: 'The Acacia Presidential Residence',
    shortName: 'Presidential Residence',
    level: 1,
    className: 'Ultra Luxury',
    image: 's1-living',
    gallery: ['s1-living', 'pool', 'bathtub', 'vanity', 's4-bedroom'],
    summary:
      'Our most exclusive residence: expansive living spaces, spa-inspired bathrooms and complete privacy, with one to four bedrooms.',
    description:
      'Our most exclusive residence: expansive living spaces, spa-inspired bathrooms and complete privacy, available with one to four bedrooms.',
    intro:
      'The Presidential Residence is the ranch at its most private. Generous living rooms open to the landscape, bathrooms are finished in stone and marble, and the indoor pool sits a few steps from your door. With one to four bedrooms, it is a residence for families, principals and private groups who would rather not share a corridor with anyone.',
    rates: [
      { label: '1-Bedroom Presidential Suite', adults: 2, hb: 100000, fb: 120000 },
      { label: '2-Bedroom Presidential Suite', adults: 4, hb: 150000, fb: 180000 },
      { label: '3-Bedroom Presidential Suite', adults: 6, hb: 200000, fb: 240000 },
      { label: '4-Bedroom Presidential Suite', adults: 8, hb: 250000, fb: 300000 },
    ],
    rateHead: 'Residence',
    stayName: 'Presidential Residence',
    perks: true,
    highlights: [
      'Private indoor swimming pool',
      'Spa-inspired stone and marble bathrooms',
      'Expansive living and dining spaces',
      'One to four bedrooms for up to eight adults',
      'Complete privacy with dedicated service',
      'Complimentary ranch experiences and amenities',
    ],
    perfectFor: ['Principals and private groups', 'Multi-generational families', 'Extended celebratory stays'],
    seoTitle: 'The Presidential Residence | Acacia Ranch, Laikipia',
    seoDescription:
      'The Acacia Presidential Residence: one to four bedrooms, a private indoor pool, spa bathrooms and complete privacy. Half board from KES 100,000 per night.',
  },
  {
    slug: 'royal-grand-suite',
    name: 'The Royal Grand Suite',
    shortName: 'Royal Grand Suite',
    level: 2,
    className: 'Ultra Luxury',
    image: 'royal-1',
    gallery: ['royal-1', 'royal-2', 'royal-3', 'royal-4', 'royal-5', 'royal-6', 'royal-7', 'royal-8', 'royal-9', 'royal-10', 'royal-11', 'royal-12'],
    summary:
      'An exclusive luxury retreat of refined comfort, breathtaking natural surroundings and thoughtfully curated experiences.',
    description:
      'An exclusive luxury retreat experience: refined comfort, breathtaking natural surroundings, unforgettable wildlife encounters and thoughtfully curated experiences designed to make your stay truly exceptional.',
    intro:
      'A suite written in stone, timber and glass. The Royal Grand Suite opens onto green hillside views, with a freestanding bathtub set against the window and a fireplace for the cool Laikipia evenings. It is the address for a milestone stay that should feel effortless from the first morning.',
    rates: [{ label: 'Royal Grand Suite', adults: 2, hb: 58000, fb: 70000 }],
    rateHead: 'Suite',
    stayName: 'Royal Grand Suite',
    perks: true,
    highlights: [
      'Freestanding bathtub with hillside views',
      'Stone fireplace and open living space',
      'Private deck framed by glass',
      'King bedroom for two adults',
      'Complimentary ranch experiences and amenities',
    ],
    perfectFor: ['Couples', 'Honeymoon stays', 'Quiet celebratory escapes'],
    seoTitle: 'The Royal Grand Suite | Acacia Ranch, Laikipia',
    seoDescription:
      'The Royal Grand Suite at Acacia Ranch: a stone fireplace, freestanding bathtub with hillside views and a private deck. Half board from KES 58,000 per night.',
  },
  {
    slug: 'skyview-penthouse-suite',
    name: 'The Skyview Penthouse Suite',
    shortName: 'Skyview Penthouse',
    level: 3,
    className: 'Exceptional Luxury',
    image: 'skyview-1',
    gallery: ['skyview-1', 'skyview-2', 'skyview-3', 'skyview-4', 'skyview-5', 'skyview-6', 'skyview-7', 'skyview-8', 'skyview-9', 'skyview-10'],
    summary:
      'Elevated luxury, breathtaking views and exceptional comfort in beautifully appointed penthouses with one to three bedrooms.',
    description:
      'Experience elevated luxury, breathtaking views and exceptional comfort in our beautifully appointed Skyview Penthouses, available with one to three bedrooms. Luxury above the ordinary, where every stay becomes an experience.',
    intro:
      'Luxury above the ordinary. The Skyview Penthouses sit high on the property, where the horizon does most of the decorating. One to three bedrooms make them unusually flexible: an intimate escape for two, or a generous private floor for family and friends.',
    rates: [
      { label: '1-Bedroom Skyview Penthouse', adults: 2, hb: 40000, fb: 55000 },
      { label: '2-Bedroom Skyview Penthouse', adults: 4, hb: 60000, fb: 70000 },
      { label: '3-Bedroom Skyview Penthouse', adults: 6, hb: 80000, fb: 100000 },
    ],
    rateHead: 'Penthouse',
    stayName: 'Skyview Penthouse',
    perks: false,
    highlights: [
      'Elevated position with long views',
      'One to three bedrooms for up to six adults',
      'Light-filled living spaces',
      'The Signature Sky Collection setting',
      'Half board or full board',
    ],
    perfectFor: ['Families and friends', 'Longer stays', 'Guests who want space and light'],
    seoTitle: 'The Skyview Penthouse Suite | Acacia Ranch, Laikipia',
    seoDescription:
      'The Skyview Penthouse at Acacia Ranch: elevated views and one to three bedrooms for up to six adults. Half board from KES 40,000 per night.',
  },
  {
    slug: 'executive-mountain-view',
    name: 'The Executive Mountain View Suite',
    shortName: 'Executive Mountain View',
    level: 4,
    className: 'Premium Luxury',
    image: 'executive-1',
    gallery: ['executive-1', 'executive-2', 'executive-3', 'executive-4', 'executive-5', 'executive-6', 'executive-7', 'executive-8', 'executive-9'],
    summary:
      'Mountain luxury with refined comfort, breathtaking views and a balance of relaxation, nature and exclusive hospitality.',
    description:
      'Escape the ordinary and experience mountain luxury: refined comfort, breathtaking mountain views and a perfect blend of relaxation, nature, wildlife encounters and exclusive hospitality.',
    intro:
      'A suite for travellers who want the mountain in the room. Deep windows, natural textures and a calm, uncluttered layout make the Executive Mountain View an easy place to work, rest and reset. It is refined without being formal — the kind of room you sink into.',
    rates: [{ label: 'Executive Mountain View Suite', adults: 2, hb: 25000, fb: 30000 }],
    rateHead: 'Suite',
    stayName: 'Executive Mountain View Suite',
    perks: true,
    highlights: [
      'Mountain-facing suite for two',
      'Refined, natural interiors',
      'Complimentary ranch experiences and amenities',
      'Ideal for short restorative stays',
      'Half board or full board',
    ],
    perfectFor: ['Couples', 'Solo travellers', 'Business travellers adding a leisure night'],
    seoTitle: 'The Executive Mountain View Suite | Acacia Ranch',
    seoDescription:
      'The Executive Mountain View Suite at Acacia Ranch: refined comfort, mountain views and a restorative setting for two. Half board from KES 25,000 per night.',
  },
  {
    slug: 'signature-luxury-suite',
    name: 'The Signature Luxury Suite',
    shortName: 'Signature Luxury Suite',
    level: 5,
    className: 'High-End Luxury',
    image: 'signature-1',
    gallery: ['signature-1', 'signature-2', 'signature-3', 'signature-4', 'signature-5', 'signature-6', 'signature-7', 'signature-8', 'signature-9', 'signature-10', 'signature-11', 'signature-12'],
    summary:
      'An extraordinary escape of elegant interiors and exceptional comfort, available with one to four bedrooms.',
    description:
      'Indulge in an extraordinary luxury escape: elegant interiors, exceptional comfort and breathtaking natural surroundings, available with one to four bedrooms. Where timeless elegance meets unforgettable experiences.',
    intro:
      'The Signature Luxury Suite is the ranch\'s most versatile address. One to four bedrooms, elegant living space and a setting that works equally well for a couple\'s escape or a family gathering. Timeless materials, considered lighting and a sense of quiet.',
    rates: [
      { label: '1-Bedroom Signature Luxury Suite', adults: 2, hb: 18900, fb: 21600 },
      { label: '2-Bedroom Signature Luxury Suite', adults: 4, hb: 25000, fb: 30000 },
      { label: '3-Bedroom Signature Luxury Suite', adults: 6, hb: 35000, fb: 40000 },
      { label: '4-Bedroom Signature Luxury Suite', adults: 8, hb: 40000, fb: 45000 },
    ],
    rateHead: 'Suite',
    stayName: 'Signature Suite',
    perks: true,
    highlights: [
      'One to four bedrooms for up to eight adults',
      'Elegant living and dining space',
      'Complimentary ranch experiences and amenities',
      'Flexible for couples, families and groups',
      'Half board or full board',
    ],
    perfectFor: ['Families', 'Friends travelling together', 'Celebratory weekends'],
    seoTitle: 'The Signature Luxury Suite | Acacia Ranch, Laikipia',
    seoDescription:
      'The Signature Luxury Suite at Acacia Ranch: one to four bedrooms, elegant interiors and exceptional comfort. Half board from KES 18,900 per night.',
  },
  {
    slug: 'deluxe-retreat-suite',
    name: 'The Deluxe Retreat Suite',
    shortName: 'Deluxe Retreat Suite',
    level: 6,
    className: 'Upscale Luxury',
    image: 'deluxe-1',
    gallery: ['deluxe-1', 'deluxe-2', 'deluxe-3', 'deluxe-4', 'deluxe-5', 'deluxe-6', 'deluxe-7', 'deluxe-8', 'deluxe-9', 'deluxe-10', 'deluxe-11', 'deluxe-12'],
    summary:
      'Tranquility, elegance and exceptional comfort — a suite to reconnect with nature, romance and adventure.',
    description:
      'Escape into a world of tranquility, elegance and exceptional comfort: wake up to peaceful surroundings, reconnect with nature and enjoy experiences curated for relaxation, romance and adventure. Where nature, comfort and luxury come together.',
    intro:
      'The Deluxe Retreat Suite is where the ranch feels most peaceful. Wake to birdsong, take coffee slowly, and let the day find its own shape. Elegant, comfortable and wonderfully quiet, it is an easy introduction to the Acacia way of doing things.',
    rates: [{ label: 'Deluxe Retreat Suite', adults: 2, hb: 16200, fb: 18900 }],
    rateHead: 'Suite',
    stayName: 'Deluxe Retreat Suite',
    perks: true,
    highlights: [
      'Peaceful suite for two',
      'Garden and landscape outlook',
      'Complimentary ranch experiences and amenities',
      'The ranch\'s most accessible luxury stay',
      'Half board or full board',
    ],
    perfectFor: ['First visits', 'Couples', 'Restful weekend escapes'],
    seoTitle: 'The Deluxe Retreat Suite | Acacia Ranch, Laikipia',
    seoDescription:
      'The Deluxe Retreat Suite at Acacia Ranch: a peaceful, elegant suite for two with access to the ranch\'s experiences. Half board from KES 16,200 per night.',
  },
];

export const suiteBySlug = (slug: string) => suites.find((s) => s.slug === slug);

export const perks = [
  'Complimentary Spa Massage Voucher',
  'Giraffe & Zebra Breakfast Experience',
  'Cozy Bonfire Experience',
  'Guided Ranch Tour',
  'Wine Tasting Experience',
  'Seasonal Fruit Picking & Tasting',
  'Nature Walks & Scenic Viewpoints',
  'Swimming Pool Access',
  'Fully Equipped Gym',
  'High-Speed Starlink Wi-Fi',
  'Netflix, DStv Premium & Amazon Prime Video Access',
];

export const mealPlans = [
  {
    name: 'Half Board',
    short: 'HB',
    items: ['Luxury suite accommodation', 'Daily breakfast', 'Gourmet dinner'],
    note: 'A generous rhythm: breakfast at your leisure and dinner beneath the evening sky.',
  },
  {
    name: 'Full Board',
    short: 'FB',
    items: ['Luxury suite accommodation', 'Daily breakfast', 'Gourmet lunch', 'Gourmet dinner'],
    note: 'The complete ranch day, with lunch included and all kids\' activities complimentary.',
  },
];
