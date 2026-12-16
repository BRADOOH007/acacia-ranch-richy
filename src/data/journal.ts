export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: number;
  intro: string;
  sections: ArticleSection[];
  seoTitle: string;
  seoDescription: string;
};

export const articles: Article[] = [
  {
    slug: 'best-time-to-visit-laikipia',
    title: 'The Best Time to Visit Laikipia',
    excerpt:
      'A season-by-season guide to Laikipia weather, wildlife viewing and the clearest views of Mount Kenya — and how to choose your dates.',
    category: 'Travel guide',
    date: '2026-10-14',
    image: 'gamedrive-1',
    readTime: 6,
    intro:
      'Laikipia sits on the high plateau north-west of Mount Kenya. Days are mild, nights are cool, and the light changes beautifully in every season. There is no single “best” month — only the month that suits the stay you have in mind.',
    sections: [
      {
        heading: 'January and February: clear, warm and bright',
        paragraphs: [
          'The short dry season brings warm days, cool nights and some of the clearest mountain views of the year. It is a lovely window for photography, balloon flights and long lunches outdoors.',
          'Wildlife concentrates around available water, which can make game drives rewarding. Book early: this is a popular period for honeymoons and milestone celebrations.',
        ],
      },
      {
        heading: 'March to May: the long rains',
        paragraphs: [
          'The long rains turn Laikipia green. Afternoon showers are common, the air is clean, and the landscape is at its most lush. Rates and availability are often more flexible.',
          'Plan indoor-pleasure days around the weather: spa treatments, long breakfasts, the pool and the fireplace. Game drives still run, but bring a warm, waterproof layer.',
        ],
      },
      {
        heading: 'June to October: the classic safari season',
        paragraphs: [
          'Cool, dry and settled. This is the most reliable window for wildlife viewing, with vegetation thinning as the season progresses and animals gathering near water.',
          'Mornings can be genuinely cold on the plateau. Pack layers, a warm jacket for early game drives and something comfortable for the evening fire.',
        ],
      },
      {
        heading: 'November and December: the short rains',
        paragraphs: [
          'Short rains usually arrive in November and ease into bright December days. The ranch is green, the skies are dramatic, and the festive season brings a celebratory mood.',
          'If a specific experience matters — a balloon flight, a helicopter arrival or a private dinner — build a little flexibility into your dates.',
        ],
      },
      {
        heading: 'A note on Mount Kenya',
        paragraphs: [
          'The mountain does not perform on command. It is clearest on cool, dry mornings, often just after sunrise. Guests who stay two or three nights give themselves a much better chance of the view than those passing through for a single night.',
        ],
      },
    ],
    seoTitle: 'The Best Time to Visit Laikipia, Kenya | Acacia Ranch',
    seoDescription:
      'Plan your Laikipia stay with our season-by-season guide: dry-season wildlife, green-season value and the clearest Mount Kenya views.',
  },
  {
    slug: 'how-to-get-to-acacia-ranch',
    title: 'How to Get to Acacia Ranch',
    excerpt:
      'By road, air or helicopter: a practical guide to reaching Naro Moru and the ranch from Nairobi, JKIA and Wilson Airport.',
    category: 'Plan your journey',
    date: '2026-10-02',
    image: 'privsafari-1',
    readTime: 5,
    intro:
      'Acacia Ranch is in Naro Moru, Laikipia County, in the Mount Kenya region. However you arrive, the last part of the journey should feel like the holiday has already begun.',
    sections: [
      {
        heading: 'By road from Nairobi',
        paragraphs: [
          'The drive from Nairobi normally takes around three hours, depending on traffic and the route. The road runs north through the highlands towards Nanyuki and Naro Moru, with the mountain coming into view on clear days.',
          'We can arrange a private transfer or a shared tourist transfer, round trip, with pick-up from JKIA, Wilson Airport, a Nairobi hotel or residence, or Nanyuki. Tell us your flight number and luggage when you book.',
        ],
      },
      {
        heading: 'By air',
        paragraphs: [
          'Guests flying into JKIA or Wilson Airport can connect by road, or arrange a helicopter arrival directly to the ranch. The Signature Sky Collection has five levels, from a private romantic flight to a presidential arrival with a full ceremonial welcome.',
        ],
      },
      {
        heading: 'By helicopter',
        paragraphs: [
          'Helicopter packages include the flight, scenic routing and an arrival experience. Aircraft capacity ranges from three guests in a Robinson R44 to eight in an Airbus H145. Travel with light, soft luggage.',
          'Flights operate in suitable weather. If conditions prevent a flight on your date, it is moved to the next suitable time.',
        ],
      },
      {
        heading: 'What to send us',
        list: [
          'Your arrival date and time',
          'Flight number and airport, if flying',
          'Number of guests and luggage',
          'Whether you would like a private or shared transfer',
          'Any celebration or special arrangement for the arrival',
        ],
      },
    ],
    seoTitle: 'How to Get to Acacia Ranch, Naro Moru | Travel Guide',
    seoDescription:
      'Directions to Acacia Ranch in Naro Moru, Laikipia: road transfers from Nairobi, JKIA and Wilson Airport, plus private helicopter arrivals.',
  },
  {
    slug: 'luxury-honeymoon-in-kenya',
    title: 'Planning a Luxury Honeymoon in Kenya',
    excerpt:
      'How to choose the right suite, pace the days and build a honeymoon that feels private rather than programmed.',
    category: 'Celebrations',
    date: '2026-09-18',
    image: 'everafter-1',
    readTime: 7,
    intro:
      'A honeymoon is not a checklist. It is a small, private world you build for two weeks — or two nights — before ordinary life resumes. The best ones feel unhurried, personal and slightly out of time.',
    sections: [
      {
        heading: 'Start with the room, not the itinerary',
        paragraphs: [
          'You will remember how it felt to wake up more than you will remember how many activities you ticked off. Choose a suite that gives you the atmosphere you want: the Royal Grand Suite for stone, glass and hillside views; the Presidential Residence for space and complete privacy; the Deluxe Retreat for quiet and greenery.',
        ],
      },
      {
        heading: 'Build in one memorable evening',
        paragraphs: [
          'Rather than filling every day, choose one evening to make the centrepiece: a private candlelit dinner, a bonfire under the stars, or the full Royal Ever After package with fine dining and a saxophonist.',
          'The rest of the stay can breathe. Breakfast late, read by the pool, take a walk, book a massage.',
        ],
      },
      {
        heading: 'Consider a sunrise',
        paragraphs: [
          'A hot air balloon flight is the rare experience that justifies the early alarm. You lift off before the sun, see Mount Kenya and the Laikipia landscape open out, and land to a celebration toast. It pairs beautifully with a quiet afternoon.',
        ],
      },
      {
        heading: 'Think about season and light',
        paragraphs: [
          'January and February offer clear, warm days. June to October bring cool, dry safari weather. The green seasons are quieter and extraordinarily beautiful. None of them is wrong; they simply suit different moods.',
        ],
      },
      {
        heading: 'Tell us the small things',
        paragraphs: [
          'A favourite flower. A song. A dietary preference. The year you met. The details are what turn a nice stay into the one you keep telling people about. Share them when you enquire and we will build around them.',
        ],
      },
    ],
    seoTitle: 'Planning a Luxury Honeymoon in Kenya | Acacia Ranch',
    seoDescription:
      'A practical guide to planning a luxury honeymoon in Kenya: choosing a suite, pacing the days, private dining, balloon flights and the best seasons.',
  },
  {
    slug: 'corporate-retreat-planning-checklist',
    title: 'The Corporate Retreat Planning Checklist',
    excerpt:
      'Eight decisions that turn a team away-day into a retreat people actually talk about — from objectives to the closing ceremony.',
    category: 'Corporate',
    date: '2026-09-04',
    image: 'teamult-1',
    readTime: 6,
    intro:
      'A good corporate retreat is designed backwards from the outcome you want. More laughter? Better cross-team trust? A clear strategy conversation? The setting helps, but the structure does the work.',
    sections: [
      {
        heading: '1. Name the outcome',
        paragraphs: [
          'Write one sentence: “By the end of the day, the team should be able to…” Everything else — games, seating, lunch, timings — should serve that sentence.',
        ],
      },
      {
        heading: '2. Choose the right length',
        paragraphs: [
          'A half-day suits a focused reset. A full day gives space for competition, reflection and a proper meal together. The Ultimate Corporate Retreat adds facilitation, Sip & Paint and a closing ceremony for groups that want the full arc.',
        ],
      },
      {
        heading: '3. Mix energy and reflection',
        paragraphs: [
          'Outdoor games raise the energy; facilitated conversation gives it meaning. Alternate between the two rather than stacking all the physical activity at the start.',
        ],
      },
      {
        heading: '4. Think about teams, not individuals',
        paragraphs: [
          'Mixed groups work better than department silos. Deliberately split familiar clusters so people meet colleagues they usually only see on video calls.',
        ],
      },
      {
        heading: '5. Plan the food properly',
        paragraphs: [
          'Lunch is not a break from the programme; it is part of it. A generous buffet, dietary options and a proper sit-down period change the tone of the afternoon.',
        ],
      },
      {
        heading: '6. Build in a closing moment',
        paragraphs: [
          'Awards, certificates and a short closing ceremony give the day a shape. Without one, retreats tend to end in a loose drift towards the car park.',
        ],
      },
      {
        heading: '7. Capture it',
        paragraphs: [
          'Group photography and short content reels extend the value of the day internally. Brief the photographer on the moments that matter.',
        ],
      },
      {
        heading: '8. Decide what happens next',
        paragraphs: [
          'Send a short follow-up within 48 hours: the photos, the commitments made, and the date of the next check-in. The retreat should leave a trace.',
        ],
      },
    ],
    seoTitle: 'Corporate Retreat Planning Checklist | Acacia Ranch',
    seoDescription:
      'A practical eight-step corporate retreat checklist: outcomes, timing, team mixing, food, facilitation, awards and follow-up. Plan with Acacia Ranch.',
  },
  {
    slug: 'mount-kenya-and-laikipia-experiences',
    title: 'Mount Kenya, Laikipia and the Art of a Slow Adventure',
    excerpt:
      'From night ATV trails to sunrise balloons, the experiences that make a Laikipia stay feel different from anywhere else.',
    category: 'Experiences',
    date: '2026-08-22',
    image: 'balloon-1',
    readTime: 5,
    intro:
      'Laikipia is not a place you rush. It rewards guests who stay long enough to see the light change, the fire lit and the mountain appear. These are the experiences that shape a stay.',
    sections: [
      {
        heading: 'The mountain sets the scale',
        paragraphs: [
          'Mount Kenya is Africa\'s second-highest mountain, and from the ranch it is a presence rather than a backdrop. On clear mornings it appears above the landscape and changes the way everything else looks.',
        ],
      },
      {
        heading: 'Wildlife without the crowd',
        paragraphs: [
          'Game drives from the ranch are led by professional driver-guides, with shared and private options. The appeal is not a tick-list; it is the unhurried observation of a working landscape — tracks, birds, herds and the small dramas between them.',
        ],
      },
      {
        heading: 'Adventure, gently paced',
        paragraphs: [
          'Horse riding, archery, zip lining, paintball and the shooting range sit alongside quieter pleasures: a farm visit, a bush picnic, a bonfire. The point is to choose the version of the day that fits your energy.',
        ],
      },
      {
        heading: 'Saturday nights and sunrise',
        paragraphs: [
          'The Night ATV Drive is the ranch at its most social: a two-hour guided trail, then live DJ, bonfire and cocktails. The hot air balloon is its opposite — a quiet, vertical departure at dawn, followed by a toast and a flight certificate.',
        ],
      },
      {
        heading: 'Stay another night',
        paragraphs: [
          'The most common regret is a one-night stay. Two or three nights let you do one signature experience, one slow morning and one celebration evening without watching the clock.',
        ],
      },
    ],
    seoTitle: 'Mount Kenya & Laikipia Experiences | Acacia Ranch Journal',
    seoDescription:
      'Explore Laikipia experiences from Acacia Ranch: game drives, night ATV trails, sunrise balloon flights, horse riding and quiet bush picnics.',
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
