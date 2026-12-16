export type HelicopterPackage = {
  slug: string;
  name: string;
  level: string;
  price: number;
  aircraft: string;
  max: number;
  image: string;
  position?: string;
  gallery: string[];
  lead: string;
  privileges: string[];
  arrive: string;
};

export const helicopterPackages: HelicopterPackage[] = [
  {
    slug: 'romantic-sky-escape',
    name: 'The Romantic Sky Escape',
    level: 'Level 1 · Classic Luxury',
    price: 357000,
    aircraft: 'Robinson R44',
    max: 3,
    image: 'romsky-1',
    position: '50% 50%',
    gallery: ['romsky-1', 'romsky-2', 'romsky-3', 'romsky-4', 'romsky-5', 'romsky-6', 'romsky-7'],
    lead: 'An intimate and elegant journey above the breathtaking landscapes of Mt. Kenya.',
    privileges: [
      'Private chauffeur-assisted airport reception',
      'Personalized welcome signage',
      'Private helicopter transfer',
      'Complimentary bottled water and soft drinks',
      'Scenic aerial views of Mt. Kenya and surrounding landscapes',
      'One scenic photography opportunity during the journey',
      'Warm towel and refreshing welcome drink upon arrival',
      'Welcome glass of wine or sparkling non-alcoholic beverage',
      'Private transfer from the landing site to the ranch reception',
      'Complimentary arrival photography',
    ],
    arrive: 'A warm, elegant welcome with personalized attention and a relaxed romantic atmosphere.',
  },
  {
    slug: 'executive-sky-retreat',
    name: 'The Executive Sky Retreat',
    level: 'Level 2 · Executive Luxury',
    price: 493000,
    aircraft: 'Robinson R66',
    max: 4,
    image: 'execsky-1',
    position: '50% 40%',
    gallery: ['execsky-1', 'execsky-2', 'execsky-3'],
    lead: 'Elevated comfort, personalized hospitality and a sophisticated arrival.',
    privileges: [
      'All Classic Luxury privileges',
      'Priority airport reception and luggage assistance',
      'Dedicated guest relations representative',
      'Premium refreshments served before departure',
      'Complimentary bottle of selected wine for the group',
      'Extended scenic aerial viewing route',
      'Personalized arrival welcome board',
      'Elegant floral welcome presentation',
      'Private welcome lounge setup at the ranch',
      'Professional arrival photography and short video highlights',
      'Priority check-in assistance for guests with accommodation bookings',
    ],
    arrive: 'Executive-level hospitality, discreet personal service and a premium wine welcome.',
  },
  {
    slug: 'prestige-sky-voyage',
    name: 'The Prestige Sky Voyage',
    level: 'Level 3 · Prestige VIP',
    price: 552500,
    aircraft: 'Airbus H125',
    max: 5,
    image: 'prestsky-1',
    position: '50% 45%',
    gallery: ['prestsky-1', 'prestsky-2', 'prestsky-3', 'prestsky-4', 'prestsky-5', 'prestsky-6', 'prestsky-7', 'prestsky-8'],
    lead: 'For guests who expect exceptional hospitality and a grand entrance.',
    privileges: [
      'All Executive Luxury privileges',
      'VIP reception team upon landing',
      'Elegant red carpet arrival',
      'Premium champagne or sparkling beverage welcome',
      'Scenic aerial circuit around Mt. Kenya viewpoints',
      'Aerial sightseeing over the Lake Ellis region',
      'Gourmet welcome canapés',
      'Dedicated private host',
      'Professional photography and cinematic arrival reels',
      'Personalized floral arrangements',
      'VIP lounge reception',
      'Premium luxury vehicle transfer to the accommodation',
    ],
    arrive: 'Red carpet reception, champagne service, personal hosting and professional content creation.',
  },
  {
    slug: 'royal-sky-experience',
    name: 'The Royal Sky Experience',
    level: 'Level 4 · Royal VIP',
    price: 722500,
    aircraft: 'Airbus H130',
    max: 7,
    image: 'execsky-1',
    position: '50% 40%',
    gallery: ['execsky-1', 'execsky-2', 'execsky-3'],
    lead: 'A distinguished aerial experience with royal hospitality and exclusive scenic encounters.',
    privileges: [
      'All Prestige VIP privileges',
      'Dedicated VIP concierge from departure to arrival',
      'Priority private boarding arrangements',
      'Luxury champagne and premium wine selection',
      'Signature welcome cocktail or mocktail',
      'Extended Mt. Kenya scenic sightseeing route',
      'Special aerial viewing of Lake Ellis and the alpine landscape',
      'Royal red carpet reception',
      'Floral welcome ceremony',
      'Dedicated photography and videography team',
      'Private premium lounge with refreshments',
      'Personalized guest welcome gifts',
      'Luxury SUV escort to the ranch accommodation',
    ],
    arrive: 'Royal red carpet, dedicated concierge, premium drinks, scenic experiences and an exclusive private reception.',
  },
  {
    slug: 'presidential-sky-arrival',
    name: 'The Presidential Sky Arrival',
    level: 'Level 5 · Ultra-Luxury Presidential',
    price: 1147500,
    aircraft: 'Airbus H145',
    max: 8,
    image: 'pres2-1',
    position: '50% 60%',
    gallery: ['pres2-1', 'pres2-2', 'pres2-3', 'pressky-1', 'pressky-2', 'pressky-3', 'pressky-4', 'pressky-5', 'pressky-6'],
    lead: 'The pinnacle of exclusivity, designed for distinguished guests seeking an extraordinary arrival.',
    privileges: [
      'All Royal VIP privileges',
      'Presidential airport reception with dedicated protocol assistance',
      'Exclusive VIP concierge and private guest relations manager',
      'Premium champagne selection and personalized wine service',
      'Luxury gourmet refreshments and canapés',
      'Bespoke Mt. Kenya aerial sightseeing itinerary',
      'Special scenic flight over the Lake Ellis region',
      'Presidential red carpet welcome',
      'Coordinated VIP arrival ceremony',
      'Personalized floral arrangements',
      'Dedicated professional photographer and cinematographer',
      'Premium cinematic arrival film and edited social media reels',
      'Luxury welcome gifts for each guest',
      'Private reception lounge with premium refreshments',
      'Chauffeur-driven luxury vehicle escort',
      'Dedicated butler-style arrival service',
      'Priority suite check-in and luggage handling',
      'Personalized celebration arrangements for birthdays, anniversaries or honeymoons',
    ],
    arrive: 'A presidential-level welcome with personalized service, exceptional hospitality, a ceremonial arrival and a carefully curated luxury experience.',
  },
];

export type RoadPackage = {
  slug: string;
  name: string;
  level: string;
  price: number;
  unit: 'trip' | 'person' | 'vehicle';
  vehicle: string;
  max: number;
  per?: number;
  cap?: string;
  image: string;
  position?: string;
  gallery: string[];
  lead?: string;
  items?: string[];
};

export const roadPackages: RoadPackage[] = [
  {
    slug: 'executive-vip-escort',
    name: 'Executive VIP Escort Arrival',
    level: 'Level 1 · Executive VIP',
    price: 65000,
    unit: 'trip',
    vehicle: 'Mercedes-Benz GLE',
    max: 3,
    image: 'execroad-1',
    position: '50% 62%',
    gallery: ['execroad-1', 'execroad-2', 'execroad-3', 'execroad-4'],
    items: [
      'Luxury Mercedes-Benz GLE',
      'One private security escort vehicle',
      'Professional chauffeur',
      'Two licensed private security personnel',
      'Personalized airport meet-and-greet',
      'VIP luggage assistance',
      'Complimentary refreshments',
      'Scenic photography stop',
      'Welcome glass of wine or mocktail',
      'Priority reception at Acacia Ranch',
    ],
  },
  {
    slug: 'elite-diplomatic-arrival',
    name: 'Elite Diplomatic-Style Arrival',
    level: 'Level 2 · Elite VIP',
    price: 85000,
    unit: 'trip',
    vehicle: 'Mercedes-Benz S560',
    max: 2,
    image: 'eliteroad-1',
    position: '50% 50%',
    gallery: ['eliteroad-1', 'eliteroad-2', 'eliteroad-3', 'eliteroad-4', 'eliteroad-5', 'eliteroad-6', 'eliteroad-7', 'eliteroad-8', 'eliteroad-9', 'eliteroad-10', 'eliteroad-11', 'eliteroad-12'],
    items: [
      'Chauffeur-driven Mercedes-Benz S560',
      'Two private escort vehicles',
      'Licensed private security team',
      'Dedicated VIP travel coordinator',
      'Personalized airport reception',
      'Premium onboard refreshments',
      'Selected wine welcome',
      'Elegant floral reception',
      'Professional arrival photography',
      'Private VIP welcome lounge',
      'Priority check-in assistance',
    ],
  },
  {
    slug: 'royal-vip-convoy',
    name: 'Royal VIP Convoy Experience',
    level: 'Level 3 · Royal VIP',
    price: 120000,
    unit: 'trip',
    vehicle: 'Range Rover Autobiography',
    max: 3,
    image: 'royalroad-1',
    position: '50% 60%',
    gallery: ['royalroad-1', 'royalroad-2', 'royalroad-3', 'royalroad-4', 'royalroad-5', 'royalroad-6', 'royalroad-7', 'royalroad-8'],
    items: [
      'Luxury Range Rover Autobiography',
      'Two premium security escort SUVs',
      'Licensed private security personnel',
      'Dedicated VIP concierge',
      'Personalized airport welcome',
      'Premium champagne or sparkling beverage reception',
      'Scenic countryside refreshment stop',
      'Professional photography and cinematic reels',
      'Red carpet welcome at Acacia Ranch',
      'Floral welcome arrangements',
      'Gourmet canapés',
      'Private VIP lounge reception',
      'Luxury luggage and check-in assistance',
    ],
  },
  {
    slug: 'presidential-grand-convoy',
    name: 'Presidential Grand Convoy Arrival',
    level: 'Level 4 · Presidential VIP',
    price: 180000,
    unit: 'trip',
    vehicle: 'Mercedes-Benz G-Wagon',
    max: 3,
    image: 'presroad-1',
    position: '50% 62%',
    gallery: ['presroad-1', 'presroad-2', 'presroad-3', 'presroad-4', 'presroad-5', 'presroad-6', 'presroad-7', 'presroad-8', 'presroad-9', 'presroad-10'],
    items: [
      'Mercedes-Benz G-Wagon VIP vehicle',
      'Three premium security escort SUVs',
      'Professional licensed private security team',
      'Dedicated VIP convoy coordinator',
      'Private airport meet-and-greet',
      'Personalized welcome signage',
      'Premium champagne and refreshments',
      'Scenic luxury picnic stop',
      'Professional photography and cinematic videography',
      'Presidential-style red carpet reception',
      'Personalized floral arrangements',
      'Exclusive welcome ceremony',
      'Gourmet canapés and signature cocktails',
      'Dedicated personal concierge',
      'VIP luggage handling',
      'Priority suite check-in',
      'Personalized celebration arrangements',
    ],
  },
];

export type TransferPackage = {
  slug: string;
  name: string;
  level: string;
  price: number;
  unit: 'person' | 'vehicle';
  vehicle: string;
  max: number;
  per?: number;
  image: string;
  position?: string;
  gallery: string[];
  lead: string;
  cap?: string;
};

export const transferPackages: TransferPackage[] = [
  {
    slug: 'scenic-explorer',
    name: 'The Scenic Explorer',
    level: 'Package 01 · Shared Tourist Transfer',
    price: 6000,
    unit: 'person',
    vehicle: 'Shared tourist vehicle',
    max: 30,
    image: 'scenic-1',
    position: '50% 55%',
    gallery: ['scenic-1', 'scenic-2', 'scenic-3', 'scenic-4'],
    lead: 'Comfortable group travel with scenic countryside views.',
  },
  {
    slug: 'private-safari-arrival',
    name: 'The Private Safari Arrival',
    level: 'Package 02 · Private Tourist Transfer',
    price: 30000,
    unit: 'vehicle',
    vehicle: 'Private tourist vehicle',
    max: 40,
    per: 8,
    cap: 'Capacity: 7–8 guests',
    image: 'privsafari-1',
    position: '50% 60%',
    gallery: ['privsafari-1', 'privsafari-2', 'privsafari-3', 'privsafari-4', 'privsafari-5', 'privsafari-6', 'privsafari-7', 'privsafari-8', 'privsafari-9'],
    lead: 'Exclusive transport for families, groups and private travellers.',
  },
];
