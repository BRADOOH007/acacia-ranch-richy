export type CelebrationCategory = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
};

export type CelebrationPackage = {
  slug: string;
  category: 'birthdays' | 'anniversaries' | 'honeymoons';
  name: string;
  price: number;
  image: string;
  gallery: string[];
  tag: string;
  guests: string;
  items: string[];
  badge?: string;
  summary: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
};

export const celebrationCategories: CelebrationCategory[] = [
  {
    slug: 'birthdays',
    name: 'Birthdays',
    eyebrow: 'Birthday celebrations',
    title: 'Celebrate in Unforgettable Style',
    description:
      'Beautiful decorations, fine dining, entertainment and memorable experiences, arranged by our team so you can simply enjoy the day. Add a package to any suite booking.',
    intro:
      'A birthday at Acacia is not a cake wheeled into a restaurant. It is your own corner of Laikipia, dressed for the occasion: flowers, candlelight, a table set just for you, and the people who matter. Choose one of three packages, or let us compose something entirely your own.',
    image: 'rbday-1',
    seoTitle: 'Birthday Celebrations in Laikipia | Acacia Ranch',
    seoDescription:
      'Celebrate a birthday at Acacia Ranch with private dining, luxury decorations, live entertainment and photography. Packages from KES 15,000, added to any suite.',
  },
  {
    slug: 'anniversaries',
    name: 'Anniversaries',
    eyebrow: 'Anniversary celebrations',
    title: 'Celebrate Your Love Story',
    description:
      'Romantic settings, candlelit dining and thoughtful surprises for the two of you, beneath the Laikipia sky. Add a package to any suite booking.',
    intro:
      'Some years deserve more than dinner. An anniversary at the ranch is candlelight and wide-open sky, flowers in the room, a table set where nobody else can find you. Tell us the year, the story and the small details that matter — we will take care of the rest.',
    image: 'eternal-1',
    seoTitle: 'Anniversary Celebrations in Laikipia | Acacia Ranch',
    seoDescription:
      'Mark an anniversary at Acacia Ranch with private candlelit dining, floral styling, wine and photography. Romantic packages from KES 15,000 per couple.',
  },
  {
    slug: 'honeymoons',
    name: 'Honeymoons',
    eyebrow: 'Honeymoon packages',
    title: 'Begin Forever in Laikipia',
    description:
      'Romance, privacy and unforgettable moments for newlyweds, with every detail prepared so you can simply be together. Add a package to any suite booking.',
    intro:
      'The first days of a marriage should feel unhurried. At Acacia, honeymoon mornings begin with mountain light and end with a private dinner under the stars. We handle the flowers, the cake, the photographs and the small surprises; you keep your attention where it belongs.',
    image: 'everafter-1',
    seoTitle: 'Luxury Honeymoons in Laikipia, Kenya | Acacia Ranch',
    seoDescription:
      'Plan a luxury honeymoon at Acacia Ranch, Laikipia: private dining, romantic suite styling, spa treatments and photography. Packages from KES 18,000 per couple.',
  },
];

const birthdayPackages: CelebrationPackage[] = [
  {
    slug: 'classic-birthday-surprise',
    category: 'birthdays',
    name: 'Classic Birthday Surprise',
    price: 15000,
    image: 'bday-1',
    gallery: ['bday-1', 'bday-2', 'bday-3', 'bday-4', 'bday-5', 'bday-6', 'bday-7'],
    tag: 'Perfect for couples and intimate celebrations.',
    guests: 'Up to 2 guests only',
    items: [
      'Luxury room decorations',
      'Personalized birthday cake',
      'Private candlelit dinner setup',
      'Birthday message and floral arrangement',
      'Complimentary birthday photography',
    ],
    summary: 'An intimate, beautifully styled birthday for two.',
    intro:
      'The Classic Birthday Surprise is quiet and personal: the room dressed in your honour, a cake made for you, and a candlelit table set away from everyone else. Ideal if the birthday is the reason for the trip, not the whole production.',
    seoTitle: 'Classic Birthday Surprise | Acacia Ranch',
    seoDescription:
      'An intimate birthday package for two at Acacia Ranch: luxury room styling, personalised cake, private candlelit dinner and photography. KES 15,000.',
  },
  {
    slug: 'signature-birthday-experience',
    category: 'birthdays',
    name: 'Signature Birthday Experience',
    price: 35000,
    image: 'sbday-1',
    gallery: ['sbday-1', 'sbday-2', 'sbday-3', 'sbday-4', 'sbday-5', 'sbday-6', 'sbday-7', 'sbday-8', 'sbday-9', 'sbday-10'],
    tag: 'Ideal for a premium birthday celebration.',
    guests: 'Up to 5 additional guests',
    badge: 'Most Popular',
    items: [
      'Luxury birthday decorations',
      'Customized birthday cake',
      'Exclusive outdoor dinner setup',
      'Live band or saxophonist',
      'Bonfire celebration',
      'Professional photography session',
      'Welcome mocktails',
    ],
    summary: 'An outdoor dinner, live music and a bonfire under the stars.',
    intro:
      'This is the birthday that takes over the evening. A private table is set outdoors, a saxophonist or live band plays as the light drops, and the celebration moves to the bonfire afterwards. Up to five additional guests can join you.',
    seoTitle: 'Signature Birthday Experience | Acacia Ranch',
    seoDescription:
      'Celebrate with an exclusive outdoor dinner, live band or saxophonist, bonfire and professional photography at Acacia Ranch. KES 35,000 for up to 5 guests.',
  },
  {
    slug: 'royal-birthday-celebration',
    category: 'birthdays',
    name: 'Royal Birthday Celebration',
    price: 65000,
    image: 'rbday-1',
    gallery: ['rbday-1', 'rbday-2', 'rbday-3', 'rbday-4', 'rbday-5'],
    tag: 'For an unforgettable VIP celebration.',
    guests: 'Up to 10 additional guests (inclusive)',
    badge: 'VIP',
    items: [
      'Premium themed birthday decorations',
      'Luxury customized birthday cake',
      'Exclusive private dining experience',
      'Live DJ and entertainment',
      'Professional photography and video reels',
      'Private bonfire experience',
      'Wine tasting experience',
      'Dedicated birthday host',
    ],
    summary: 'The full production: private dining, DJ, content team and a host.',
    intro:
      'The Royal Birthday is designed for a milestone. A dedicated host keeps the evening moving while a private dining room, DJ, wine tasting and content team take care of the atmosphere. Up to ten additional guests can be included.',
    seoTitle: 'Royal Birthday Celebration | Acacia Ranch',
    seoDescription:
      'A VIP birthday at Acacia Ranch with private dining, live DJ, wine tasting, bonfire and photo/video reels. KES 65,000 for up to 10 guests.',
  },
];

const anniversaryPackages: CelebrationPackage[] = [
  {
    slug: 'timeless-love-anniversary',
    category: 'anniversaries',
    name: 'Timeless Love Anniversary',
    price: 15000,
    image: 'tlove-1',
    gallery: ['tlove-1', 'tlove-2', 'tlove-3', 'tlove-4', 'tlove-5', 'tlove-6', 'tlove-7'],
    tag: 'A romantic, intimate celebration for two.',
    guests: 'Up to 2 guests only',
    items: [
      'Romantic room decorations',
      'Personalized anniversary cake',
      'Private candlelit dinner setup',
      'Flower bouquet',
      'Anniversary welcome surprise',
    ],
    summary: 'Flowers, candlelight and a quiet anniversary for two.',
    intro:
      'A gentle way to mark the date: the suite dressed in soft florals, a bouquet waiting, and dinner served by candlelight. No audience, no schedule — just the two of you and the Laikipia night.',
    seoTitle: 'Timeless Love Anniversary | Acacia Ranch',
    seoDescription:
      'An intimate anniversary for two at Acacia Ranch: romantic room styling, personalised cake, candlelit dinner and a bouquet. KES 15,000 per couple.',
  },
  {
    slug: 'forever-yours-anniversary',
    category: 'anniversaries',
    name: 'Forever Yours Anniversary',
    price: 25000,
    image: 'fyours-1',
    gallery: ['fyours-1', 'fyours-2', 'fyours-3', 'fyours-4', 'fyours-5', 'fyours-6'],
    tag: 'An elevated celebration of your journey together.',
    guests: 'Up to 4 guests',
    badge: 'Most Popular',
    items: [
      'Premium romantic room decorations',
      'Customized anniversary cake',
      'Luxury private dinner setup',
      'Fresh flower bouquet',
      'Wine and chocolate arrangement',
      'Couples\' photography session',
      'Romantic bonfire setup',
    ],
    summary: 'A private dinner, a bonfire and photographs to keep.',
    intro:
      'Forever Yours adds a little more theatre: a luxury private dinner, wine and chocolate in the room, a bonfire lit for the two of you, and a couples\' photography session so the evening does not only live in memory.',
    seoTitle: 'Forever Yours Anniversary | Acacia Ranch',
    seoDescription:
      'Celebrate an anniversary with a luxury private dinner, wine and chocolate, bonfire and couples\' photography at Acacia Ranch. KES 25,000.',
  },
  {
    slug: 'eternal-romance-anniversary',
    category: 'anniversaries',
    name: 'Eternal Romance VIP Anniversary',
    price: 45000,
    image: 'eternal-1',
    gallery: ['eternal-1', 'eternal-2', 'eternal-3', 'eternal-4', 'eternal-5', 'eternal-6'],
    tag: 'Our ultimate romantic VIP experience.',
    guests: 'Up to 6 additional guests',
    badge: 'VIP',
    items: [
      'Grand luxury room decorations',
      'Premium customized anniversary cake',
      'Exclusive fine-dining setup',
      'Live saxophonist performance',
      'Premium flower bouquet',
      'Wine and luxury chocolate hamper',
      'Couples\' spa massage',
      'Professional photography and video reel',
      'Private bonfire celebration',
    ],
    summary: 'Fine dining, a saxophonist, spa and a film of the evening.',
    intro:
      'The fullest expression of the anniversary package: a grand floral setting, fine dining, live saxophone, couples\' spa treatments and a professional film of the celebration. Up to six additional guests can join.',
    seoTitle: 'Eternal Romance VIP Anniversary | Acacia Ranch',
    seoDescription:
      'The ultimate anniversary at Acacia Ranch: fine dining, live saxophonist, couples\' spa, luxury hamper and a professional film. KES 45,000.',
  },
];

const honeymoonPackages: CelebrationPackage[] = [
  {
    slug: 'sweet-beginnings-honeymoon',
    category: 'honeymoons',
    name: 'Sweet Beginnings Honeymoon',
    price: 18000,
    image: 'sweet-1',
    gallery: ['sweet-1'],
    tag: 'Classic Romantic Experience',
    guests: 'Per couple',
    items: [
      'Romantic honeymoon room decorations',
      'Personalized honeymoon cake',
      'Private candlelit dinner setup',
      'Fresh flower bouquet',
      'Chocolate and seasonal fruit platter',
      'Romantic welcome surprise',
    ],
    summary: 'A soft landing for newlyweds: flowers, cake and candlelight.',
    intro:
      'Sweet Beginnings is the classic honeymoon welcome: the suite dressed in romantic florals, a personalised cake, a bouquet, and a private candlelit dinner on your first evening. Simple, thoughtful and entirely yours.',
    seoTitle: 'Sweet Beginnings Honeymoon | Acacia Ranch',
    seoDescription:
      'A classic honeymoon package at Acacia Ranch: romantic suite styling, cake, bouquet and private candlelit dinner. KES 18,000 per couple.',
  },
  {
    slug: 'love-in-paradise-honeymoon',
    category: 'honeymoons',
    name: 'Love in Paradise Honeymoon',
    price: 35000,
    image: 'paradise-1',
    gallery: ['paradise-1'],
    tag: 'Premium Romantic Experience',
    guests: 'Per couple',
    badge: 'Most Popular',
    items: [
      'Premium honeymoon room decorations',
      'Customized honeymoon cake',
      'Exclusive romantic dinner setup',
      'Wine and luxury chocolate arrangement',
      'Couples\' spa massage',
      'Romantic scenic picnic setup',
      'Professional couples\' photography',
      'Personalized honeymoon gift',
    ],
    summary: 'A scenic picnic, spa treatments and photographs for two.',
    intro:
      'Love in Paradise adds the landscape: a scenic picnic set up on the ranch, a couples\' spa massage, wine and chocolate waiting in the suite, and a photography session to catch the two of you at your happiest.',
    seoTitle: 'Love in Paradise Honeymoon | Acacia Ranch',
    seoDescription:
      'A premium honeymoon at Acacia Ranch with scenic picnic, couples\' spa, wine and chocolate, and photography. KES 35,000 per couple.',
  },
  {
    slug: 'royal-ever-after-honeymoon',
    category: 'honeymoons',
    name: 'Royal Ever After Honeymoon',
    price: 65000,
    image: 'everafter-1',
    gallery: ['everafter-1'],
    tag: 'Ultimate VIP Honeymoon Experience',
    guests: 'Per couple',
    badge: 'VIP',
    items: [
      'Grand luxury honeymoon room transformation',
      'Premium customized honeymoon cake',
      'Exclusive private fine-dining setup',
      'Live saxophonist performance',
      'Premium wine and fresh flower arrangement',
      'Luxury couples\' spa treatment',
      'Romantic sunset picnic experience',
      'Professional photography and cinematic video reel',
      'Personalized luxury honeymoon gift hamper',
      'Private bonfire celebration',
    ],
    summary: 'The grand honeymoon: fine dining, saxophone, spa and a film.',
    intro:
      'Royal Ever After is the honeymoon as a production. The suite is transformed, dinner is private and accompanied by a saxophonist, the spa treatments are longer, and a sunset picnic and cinematic film complete the story.',
    seoTitle: 'Royal Ever After Honeymoon | Acacia Ranch',
    seoDescription:
      'The ultimate honeymoon at Acacia Ranch: grand suite styling, private fine dining, saxophonist, spa, sunset picnic and film. KES 65,000 per couple.',
  },
];

export const celebrationPackages: CelebrationPackage[] = [
  ...birthdayPackages,
  ...anniversaryPackages,
  ...honeymoonPackages,
];

export const packagesByCategory = (category: string) =>
  celebrationPackages.filter((p) => p.category === category);
