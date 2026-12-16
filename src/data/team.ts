export type TeamPackage = {
  slug: string;
  name: string;
  tag: string;
  price: number;
  image: string;
  gallery: string[];
  duration: string;
  badge?: string;
  items: string[];
  schedule: [string, string][];
  seoTitle: string;
  seoDescription: string;
};

export const teamPackages: TeamPackage[] = [
  {
    slug: 'half-day',
    name: 'Half-Day Team Building Experience',
    tag: 'A focused and refreshing team experience',
    price: 5000,
    image: 'teamhalf-1',
    gallery: ['teamhalf-1', 'teamhalf-2', 'teamhalf-3', 'teamhalf-4', 'teamhalf-5'],
    duration: 'Approximately 3½ hours',
    items: [
      'Welcome refreshments: tea, coffee and snacks',
      'Professional team-building facilitator',
      'Giant Jenga Challenge',
      'Stick Catching Challenge',
      'Ring Toss Competition',
      'Cornhole Games',
      'All-Weather Tic-Tac-Toe',
      'Connect Four Challenge',
      'Team coordination and communication exercises',
      'Access to team-building grounds and equipment',
      'Drinking water',
      'Group photography',
    ],
    schedule: [
      ['9:00 – 9:30 am', 'Arrival, welcome and briefing'],
      ['9:30 – 11:30 am', 'Team-building games and challenges'],
      ['11:30 am – 12:30 pm', 'Team highlights, photography and wrap-up'],
    ],
    seoTitle: 'Half-Day Team Building in Laikipia | Acacia Ranch',
    seoDescription:
      'A focused half-day team building programme at Acacia Ranch, Laikipia, with facilitator, games and refreshments. KES 5,000 per person.',
  },
  {
    slug: 'full-day',
    name: 'Full-Day Team Building Experience',
    tag: 'The complete outdoor team experience',
    price: 7900,
    image: 'teamfull-1',
    gallery: ['teamfull-1', 'teamfull-2', 'teamfull-3', 'teamfull-4', 'teamfull-5', 'teamfull-6'],
    duration: 'Approximately 7½ hours',
    badge: 'Most Popular',
    items: [
      'Welcome tea, coffee and morning snacks',
      'Professional team-building facilitator',
      'All half-day team-building games',
      'Guided archery challenge',
      'Team Olympics and competitive challenges',
      'Relay races and tug-of-war',
      'Team coordination and leadership exercises',
      'Buffet lunch',
      'Afternoon tea and refreshments',
      'Access to outdoor team-building grounds',
      'Group photography',
      'Team awards and recognition',
    ],
    schedule: [
      ['9:00 – 9:30 am', 'Arrival, registration and briefing'],
      ['9:30 – 11:00 am', 'Team bonding and outdoor games'],
      ['11:00 am – 12:30 pm', 'Archery and team challenges'],
      ['12:30 – 1:30 pm', 'Buffet lunch and relaxation'],
      ['1:30 – 3:30 pm', 'Team Olympics and group activities'],
      ['3:30 – 4:00 pm', 'Afternoon tea and team reflections'],
      ['4:00 – 4:30 pm', 'Awards, photography and departure'],
    ],
    seoTitle: 'Full-Day Team Building in Laikipia | Acacia Ranch',
    seoDescription:
      'A full-day corporate team building programme at Acacia Ranch with archery, Team Olympics, buffet lunch and awards. KES 7,900 per person.',
  },
  {
    slug: 'ultimate-corporate-retreat',
    name: 'The Ultimate Corporate Retreat',
    tag: 'Our premium, fully coordinated corporate day',
    price: 10000,
    image: 'teamult-1',
    gallery: ['teamult-1', 'teamfull-5', 'teamult-2', 'teamfull-6', 'teamhalf-3'],
    duration: 'Approximately 8 hours',
    badge: 'VIP',
    items: [
      'VIP welcome refreshments and gourmet snacks',
      'Dedicated professional facilitator and event coordination',
      'All half-day and full-day team-building games',
      'Giant Jenga, Stick Catching, Ring Toss, Cornhole, Tic-Tac-Toe and Connect Four',
      'Guided archery experience',
      'Leadership and problem-solving challenges',
      'Team Olympics, relay races and tug-of-war',
      'Guided Sip & Paint experience with materials provided',
      'Premium buffet lunch: chef\'s selection',
      'Afternoon high tea and desserts',
      'Scenic ranch tour and Mount Kenya viewpoint photography',
      'Professional group photography',
      'Team awards and certificates',
      'Optional customized corporate branding',
    ],
    schedule: [
      ['9:00 – 9:30 am', 'VIP arrival, welcome tea and briefing'],
      ['9:30 – 11:00 am', 'Interactive team games and icebreakers'],
      ['11:00 am – 12:00 pm', 'Archery and leadership challenges'],
      ['12:00 – 1:00 pm', 'Team Olympics and competitive games'],
      ['1:00 – 2:00 pm', 'Premium buffet lunch'],
      ['2:00 – 3:30 pm', 'Guided Sip & Paint experience'],
      ['3:30 – 4:30 pm', 'Scenic ranch experience and photography'],
      ['4:30 – 5:00 pm', 'Awards, certificates and closing ceremony'],
    ],
    seoTitle: 'Corporate Retreat in Laikipia | Acacia Ranch',
    seoDescription:
      'The Ultimate Corporate Retreat at Acacia Ranch: full-day facilitation, archery, Sip & Paint, premium lunch and awards. KES 10,000 per person.',
  },
];
