export type Experience = {
  slug: string;
  name: string;
  category: 'signature' | 'ranch';
  image: string;
  position?: string;
  gallery: string[];
  price: number;
  unit: string;
  priceLabel?: string;
  duration: string;
  summary: string;
  intro: string[];
  includes: string[];
  goodToKnow: string[];
  schedule?: [string, string][];
  badge?: string;
  seoTitle: string;
  seoDescription: string;
};

export const experiences: Experience[] = [
  {
    slug: 'night-atv-drive',
    name: 'Night ATV Drive Experience',
    category: 'signature',
    image: 'nightatv-1',
    gallery: ['nightatv-1', 'nightatv-2', 'nightatv-3', 'nightatv-4', 'nightatv-5', 'nightatv-6'],
    price: 10000,
    unit: 'per person',
    duration: 'Saturday nights · 6:00 pm onwards',
    badge: 'Signature · Saturday nights',
    summary: 'A two-hour guided night trail, then live music, bonfire and cocktails beneath the stars.',
    intro: [
      'As the light leaves Laikipia, the ranch changes character. Engines start, the trail opens, and a guided convoy heads out into the cool night air for two hours of driving under an enormous sky.',
      'Back at the ranch, the evening continues properly: live DJ, bonfire, cocktails and a table of people who have just shared something memorable. It is the most social experience on the property, and the one guests tend to talk about first.',
    ],
    includes: [
      '2-hour guided night ATV trail adventure',
      'ATV safety briefing and preparation',
      'Welcome refreshments',
      'Bring-a-plus-one experience',
      'Professional photography',
      'Professional reels and content creation',
      'After-drive party access',
      'Live DJ entertainment',
      'Bonfire experience',
      'Social networking and entertainment',
      'Cocktails, two glasses of mocktails and five rounds of shots',
    ],
    goodToKnow: [
      'The experience runs on Saturday nights.',
      'Arrive from 6:00 pm for registration and briefing.',
      'The guided trail runs from 7:00 pm to 9:00 pm.',
      'The after-party continues from 9:00 pm.',
      'Advance booking is recommended, especially for groups.',
    ],
    schedule: [
      ['6:00 pm', 'Arrival and registration'],
      ['6:00 – 7:00 pm', 'ATV briefing, preparation and refreshments'],
      ['7:00 – 9:00 pm', 'Guided night ATV trail'],
      ['9:00 pm onwards', 'Live DJ, bonfire, drinks and after-party'],
    ],
    seoTitle: 'Night ATV Drive Experience in Laikipia | Acacia Ranch',
    seoDescription:
      'Ride a guided night ATV trail at Acacia Ranch, then enjoy live DJ, bonfire and cocktails. Saturdays from 6 pm. KES 10,000 per person.',
  },
  {
    slug: 'hot-air-balloon',
    name: 'Hot Air Balloon Experience',
    category: 'signature',
    image: 'balloon-1',
    gallery: ['balloon-1', 'balloon-2', 'balloon-3', 'balloon-4'],
    price: 30000,
    unit: 'per adult',
    priceLabel: 'Adults KES 30,000 · Children (6–11) KES 10,000',
    duration: '45–60 minute flight · early morning',
    badge: 'Signature · Sunrise',
    summary: 'A sunrise flight above Mount Kenya and the Laikipia landscape, with a celebration toast on landing.',
    intro: [
      'You leave the ground before the sun does. The balloon rises quietly over the ranch, the plains open out, and Mount Kenya appears on the horizon. For the next 45 to 60 minutes, the landscape is yours to look at properly.',
      'Flights are led by professional pilots with full safety equipment and a pre-flight briefing. On landing, there is a champagne or juice toast, a flight certificate, and return transfers to the ranch.',
    ],
    includes: [
      'Pre-flight safety briefing',
      '45–60 minute scenic hot air balloon flight',
      'Spectacular aerial views of Mount Kenya and the Laikipia landscape',
      'Magical sunrise experience',
      'Champagne or juice celebration toast',
      'Professional photography opportunities',
      'Flight certificate',
      'Return transfers from Acacia Ranch',
      'Light refreshments',
      'Professional pilots and safety equipment',
    ],
    goodToKnow: [
      'Adults are 12 years and above; children are 6–11 years.',
      'Flights operate early morning, weather permitting.',
      'The experience is subject to suitable weather conditions.',
      'Book ahead and allow flexibility for the flight window.',
    ],
    seoTitle: 'Hot Air Balloon Safari in Laikipia | Acacia Ranch',
    seoDescription:
      'Take a sunrise hot air balloon flight over Mount Kenya and Laikipia from Acacia Ranch. 45–60 minutes, from KES 30,000 per adult.',
  },
  {
    slug: 'horse-riding',
    name: 'Horse Riding',
    category: 'ranch',
    image: 'horse-1',
    position: 'center 40%',
    gallery: ['horse-1', 'horse-2', 'horse-3', 'horse-4', 'horse-5', 'horse-6', 'horse-7', 'horse-8'],
    price: 2500,
    unit: 'per person',
    duration: '30 minutes',
    summary: 'A guided half-hour in the saddle, with the ranch and its views opening out around you.',
    intro: [
      'There is no better way to read a landscape than from a horse. This guided half-hour ride takes you out into the ranch, away from the buildings and into the quieter country, at a pace that lets you look around.',
      'The team briefs you before you set off and matches the ride to your experience. Beginners are welcome; the point is the view, not the speed.',
    ],
    includes: ['Guided horse ride', 'Safety briefing and fitting', '30 minutes in the saddle'],
    goodToKnow: ['Wear closed shoes and comfortable trousers.', 'Tell the team about any prior riding experience.', 'Subject to availability and weather.'],
    seoTitle: 'Horse Riding in Laikipia | Acacia Ranch',
    seoDescription:
      'Enjoy a guided 30-minute horse ride through the Laikipia landscape at Acacia Ranch. KES 2,500 per person.',
  },
  {
    slug: 'archery',
    name: 'Archery',
    category: 'ranch',
    image: 'archery-1',
    gallery: ['archery-1', 'archery-2', 'archery-3', 'archery-4'],
    price: 1500,
    unit: 'per session',
    duration: 'Session with briefing',
    summary: 'Bow, arrows, a target and a very satisfying thud. A timeless ranch skill for all ages.',
    intro: [
      'Archery is one of those activities that quietly absorbs everyone. The first arrows miss, the second group gets closer, and then someone finds the middle of the target and the competition begins.',
      'The session includes your bow, arrows and a full safety briefing. It works beautifully for couples, families and corporate groups.',
    ],
    includes: ['Bow and arrows', 'Safety briefing', 'Target practice session'],
    goodToKnow: ['Suitable for beginners.', 'Children should be supervised by the ranch team.', 'Groups can be accommodated with advance notice.'],
    seoTitle: 'Archery at Acacia Ranch, Laikipia',
    seoDescription:
      'Try guided archery at Acacia Ranch in Laikipia. Bows, arrows and safety briefing included. KES 1,500 per session.',
  },
  {
    slug: 'zip-lining',
    name: 'Zip Lining',
    category: 'ranch',
    image: 'zip-1',
    gallery: ['zip-1', 'zip-2', 'zip-3', 'zip-4', 'zip-5', 'zip-6', 'zip-7', 'zip-8', 'zip-9', 'zip-10', 'zip-11'],
    price: 1500,
    unit: 'per ride',
    duration: 'Per ride',
    summary: 'A fast, bright moment of flight across the ranch, with safety gear and guidance included.',
    intro: [
      'Zip lining is the shortest experience on the rate card and possibly the loudest. You clip in, step off, and for a few seconds the ranch is moving underneath you.',
      'Safety gear and guidance are provided. It is an easy addition to a family day or a team-building programme.',
    ],
    includes: ['Safety gear', 'Instructor guidance', 'One zip line ride'],
    goodToKnow: ['Wear secure footwear.', 'Participants must follow the instructor\'s guidance.', 'Subject to weather and operational availability.'],
    seoTitle: 'Zip Lining in Laikipia | Acacia Ranch',
    seoDescription:
      'Take a zip line ride at Acacia Ranch in Laikipia, with safety gear and guidance included. KES 1,500 per ride.',
  },
  {
    slug: 'paintball',
    name: 'Paintball',
    category: 'ranch',
    image: 'paintball-1',
    position: 'center 35%',
    gallery: ['paintball-1', 'paintball-2', 'paintball-3', 'paintball-4'],
    price: 2000,
    unit: 'per session',
    duration: 'Session with equipment',
    summary: 'A proper outdoor skirmish with equipment and 100 paintballs included.',
    intro: [
      'Paintball at the ranch is played outdoors, with enough space to move, hide and plan. The session includes your equipment and 100 paintballs, which is generally enough to discover a competitive streak you did not know you had.',
      'It is a natural fit for team building, friends travelling together and teenagers with energy to spend.',
    ],
    includes: ['Paintball equipment', '100 paintballs', 'Safety briefing and marshalling'],
    goodToKnow: ['Wear older clothing and closed shoes.', 'Protective equipment must be worn throughout.', 'Groups should book in advance.'],
    seoTitle: 'Paintball in Laikipia | Acacia Ranch',
    seoDescription:
      'Play outdoor paintball at Acacia Ranch, Laikipia. Equipment and 100 paintballs included. KES 2,000 per session.',
  },
  {
    slug: 'shooting-range',
    name: 'Shooting Range Experience',
    category: 'ranch',
    image: 'range-1',
    position: 'center 40%',
    gallery: ['range-1', 'range-2', 'range-3', 'range-4', 'range-5'],
    price: 3000,
    unit: 'per session',
    duration: 'Session with 20 bullets',
    summary: 'A supervised introduction to the range, with 20 bullets and a full safety briefing.',
    intro: [
      'A controlled, supervised session at the ranch range. You will receive a safety briefing before taking your turn, with the instructor alongside throughout.',
      'The experience includes 20 bullets. It is calm, precise and surprisingly meditative once the nerves settle.',
    ],
    includes: ['20 bullets', 'Full safety briefing', 'Supervised range session'],
    goodToKnow: ['Participants must follow all instructor guidance.', 'Age and supervision requirements apply.', 'Booking in advance is recommended.'],
    seoTitle: 'Shooting Range Experience in Laikipia | Acacia Ranch',
    seoDescription:
      'Try a supervised shooting range session at Acacia Ranch, Laikipia. 20 bullets and safety briefing included. KES 3,000 per session.',
  },
  {
    slug: 'bush-picnic',
    name: 'Bush Picnic',
    category: 'ranch',
    image: 'picnic-1',
    position: 'center 55%',
    gallery: ['picnic-1', 'picnic-2', 'picnic-3', 'picnic-4'],
    price: 3500,
    unit: 'per setup',
    duration: 'Up to 4 hours',
    summary: 'A private picnic set up in the open country, with a basket and up to four hours to enjoy it.',
    intro: [
      'A table, a blanket, a basket and no reason to rush. The bush picnic is set up for you somewhere quiet on the ranch, with the landscape doing the entertaining.',
      'It works for couples, families and small groups, and can be paired with a game drive or a photography session. The setup is yours for up to four hours.',
    ],
    includes: ['Picnic setup', 'Picnic basket', 'Up to 4 hours at the setting'],
    goodToKnow: ['Tell us about dietary requirements when booking.', 'The setting is weather-dependent.', 'Advance notice helps us prepare the basket.'],
    seoTitle: 'Bush Picnic in Laikipia | Acacia Ranch',
    seoDescription:
      'Book a private bush picnic at Acacia Ranch, Laikipia, with a picnic setup and basket for up to four hours. KES 3,500 per setup.',
  },
  {
    slug: 'bonfire',
    name: 'Bonfire Chill Setup',
    category: 'ranch',
    image: 'bonfire-1',
    position: 'center 45%',
    gallery: ['bonfire-1', 'bonfire-2'],
    price: 5000,
    unit: 'per setup',
    duration: 'Up to 4 hours',
    summary: 'A private fire, a comfortable setup and four hours of wide-open night sky.',
    intro: [
      'Laikipia nights are cool and extraordinarily clear. A private bonfire gives the evening a centre: a fire to sit around, a drink in hand, and conversation that lasts longer than it usually would.',
      'The setup is arranged for you and kept going for up to four hours. Add it to a celebration, a family evening or a quiet night for two.',
    ],
    includes: ['Private bonfire setup', 'Seating arrangement', 'Up to 4 hours'],
    goodToKnow: ['Subject to weather and safety conditions.', 'A bonfire attendant manages the fire.', 'Can be paired with dinner or a celebration package.'],
    seoTitle: 'Private Bonfire Experience in Laikipia | Acacia Ranch',
    seoDescription:
      'Book a private bonfire setup at Acacia Ranch, Laikipia, for up to four hours under the stars. KES 5,000 per setup.',
  },
  {
    slug: 'farm-visit',
    name: 'Farm Visit Experience',
    category: 'ranch',
    image: 'farm-1',
    gallery: ['farm-1', 'farm-2', 'farm-3', 'farm-4', 'farm-5', 'farm-6'],
    price: 3000,
    unit: 'per person',
    duration: 'Guided visit',
    summary: 'Meet the working side of the ranch — and redeem the cost against produce or activities the same day.',
    intro: [
      'The ranch is a working landscape, and the farm visit is a chance to see it properly: what grows, what is in season, and how the kitchen is connected to the ground around it.',
      'The KES 3,000 is fully redeemable against activities or farm produce on the same day, which makes it an easy, generous introduction to the property.',
    ],
    includes: ['Guided farm visit', 'Seasonal produce insight', 'Full redemption against activities or farm produce on the same day'],
    goodToKnow: ['Redemption applies on the same day.', 'Seasonal availability affects what is growing.', 'Wear comfortable walking shoes.'],
    seoTitle: 'Farm Visit Experience in Laikipia | Acacia Ranch',
    seoDescription:
      'Visit the working farm at Acacia Ranch, Laikipia. KES 3,000 per person, fully redeemable on farm produce or activities the same day.',
  },
  {
    slug: 'scenic-photography',
    name: 'Scenic Photography Experience',
    category: 'ranch',
    image: 'photo-1',
    position: 'center 35%',
    gallery: ['photo-1', 'gamedrive-2', 'gamedrive-1', 'gamedrive-3'],
    price: 1000,
    unit: 'per person',
    duration: 'Flexible',
    summary: 'Access to the ranch\'s finest viewpoints, with time to make the photographs you came for.',
    intro: [
      'Some guests arrive with a camera and a clear idea of the shot they want. The scenic photography experience gives you access to the ranch\'s best viewpoints and the time to work with the light.',
      'It is deliberately flexible. Come at golden hour, stay for the long shadows, and let the landscape set the schedule.',
    ],
    includes: ['Access to scenic viewpoints', 'Flexible duration', 'Guidance on the best light and locations'],
    goodToKnow: ['Bring your own camera equipment.', 'Golden hour is the most requested window.', 'Let us know if you would like a guide.'],
    seoTitle: 'Scenic Photography at Acacia Ranch, Laikipia',
    seoDescription:
      'Photograph the Laikipia landscape at Acacia Ranch with access to scenic viewpoints and flexible timing. KES 1,000 per person.',
  },
];

export const experienceBySlug = (slug: string) => experiences.find((e) => e.slug === slug);

export type GameDrive = {
  slug: string;
  name: string;
  duration: string;
  price: number;
  unit: string;
  capacity: string;
  summary: string;
  includes: string[];
};

export const gameDrives: GameDrive[] = [
  {
    slug: 'shared-half-day',
    name: 'Shared Half-Day Game Drive',
    duration: '3–4 hours',
    price: 4500,
    unit: 'per person',
    capacity: 'Shared vehicle',
    summary: 'A guided half-day in a shared safari vehicle, with a professional driver-guide.',
    includes: ['Guided wildlife viewing experience', 'Professional safari driver/guide', 'Scenic photography stops', 'Bottled drinking water', 'Comfortable safari vehicle'],
  },
  {
    slug: 'shared-full-day',
    name: 'Shared Full-Day Game Drive',
    duration: '6–8 hours',
    price: 7500,
    unit: 'per person',
    capacity: 'Shared vehicle',
    summary: 'The full safari day, with a picnic lunch and a wider sweep of the landscape.',
    includes: ['Extended guided wildlife experience', 'Professional safari driver/guide', 'Multiple scenic photography stops', 'Bottled drinking water', 'Picnic lunch', 'Scenic relaxation stops'],
  },
  {
    slug: 'private-half-day',
    name: 'Private Half-Day Game Drive',
    duration: '3–4 hours',
    price: 18000,
    unit: 'per vehicle',
    capacity: 'Up to 6 guests',
    summary: 'Your own vehicle and guide for a half day, on your own schedule.',
    includes: ['Private guided wildlife viewing', 'Professional safari driver/guide', 'Scenic photography stops', 'Bottled drinking water', 'Comfortable safari vehicle', 'Up to 6 guests per vehicle'],
  },
  {
    slug: 'private-full-day',
    name: 'Private Full-Day Game Drive',
    duration: '6–8 hours',
    price: 30000,
    unit: 'per vehicle',
    capacity: 'Up to 6 guests',
    summary: 'A private full day in the wild, with picnic lunch and the freedom to linger.',
    includes: ['Extended private guided wildlife experience', 'Professional safari driver/guide', 'Multiple scenic photography stops', 'Bottled drinking water', 'Picnic lunch', 'Scenic relaxation stops', 'Up to 6 guests per vehicle'],
  },
];

export type KidsActivity = {
  name: string;
  price: number;
  image?: string;
  note?: string;
};

export const kidsActivities: KidsActivity[] = [
  { name: 'PlayStation & Xbox Games', price: 500, image: 'gaming-1' },
  { name: 'Kids Quad Bikes', price: 1500 },
  { name: 'Paintball', price: 1500 },
  { name: 'Climbing Towers', price: 700 },
  { name: 'Trampoline', price: 500 },
  { name: 'Bouncing Castle & Merry-Go-Rounds', price: 500 },
  { name: "Children's Train Rides", price: 300 },
  { name: 'Cycling', price: 500 },
  { name: 'Boat Riding', price: 700 },
  { name: 'Heated Swimming Pool', price: 1000 },
  { name: 'Roller Skating', price: 700 },
  { name: 'Go-Karting', price: 2000 },
];

export const kidsActivitiesTotal = kidsActivities.reduce((sum, a) => sum + a.price, 0);
