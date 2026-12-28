export const business = {
  name: 'Sri Vijaya Durga Travels',
  shortName: 'SVDT',
  tagline: 'Journeys rooted in trust. Since 1995.',
  established: 1995,
  category: 'Travel agency & bus coach operator',
  address: {
    line1: 'Shop No. 7, Municipal Shopping Complex',
    line2: 'Gokavaram Bus Stand, Lakshmivarapu Pet',
    line3: 'Seshayya Metta, Rajamahendravaram',
    region: 'Andhra Pradesh',
    postalCode: '533104',
    country: 'IN',
    full: 'Shop No. 7, Municipal Shopping Complex, Gokavaram Bus Stand, Lakshmivarapu Pet, Seshayya Metta, Rajamahendravaram, Andhra Pradesh 533104',
  },
  geo: { lat: 17.0088322, lng: 81.770846 },
  phonePrimary: { display: '+91 70132 17789', tel: '+917013217789', whatsapp: '917013217789' },
  phones: [
    { display: '+91 70132 17789', tel: '+917013217789', label: 'Primary · Call & WhatsApp' },
    { display: '+91 94403 90177', tel: '+919440390177', label: 'Alternate line' },
    { display: '+91 79818 55083', tel: '+917981855083', label: 'Alternate line' },
  ],
  googleMaps: {
    placeUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJY3Lv6JulNzoR3kfb8th3CKE',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sri+Vijaya+Durga+Travels,+Gokavaram+Bus+Stand,+Rajamahendravaram,+Andhra+Pradesh+533104&destination_place_id=ChIJY3Lv6JulNzoR3kfb8th3CKE',
    embedUrl: 'https://www.google.com/maps?q=17.0088322,81.770846&z=16&output=embed',
  },
  rating: {
    value: 5.0,
    count: 26,
    source: 'Google Business Profile',
    sourceUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJY3Lv6JulNzoR3kfb8th3CKE',
    accessed: 'December 2026',
  },
  founder: {
    name: 'ADIREDY SATYANARAYANA GURUSWAMY',
    role: 'FOUNDER · SRI VIJAYA DURGA TRAVELS',
  },
  // Business hours are intentionally not listed: the listing does not publish
  // verified hours. Add them here only after SVDT confirms and a listing confirms.
  hours: null,
}

export const services = [
  {
    id: 'pilgrimage',
    title: 'Pilgrimage Tours',
    short: 'Sacred circuits, planned with care',
    description:
      'Thoughtfully paced yatras to Jyotirlingas, Shakti Peethas and temples across India — with darshan time, rest and the right coach for your group.',
    icon: 'temple',
    href: '/routes',
    linkLabel: 'Explore signature routes',
  },
  {
    id: 'marriage',
    title: 'Marriage Transportation',
    short: 'For the days that matter most',
    description:
      'Dependable coach arrangements for weddings, receptions and family gatherings — so guests arrive together, on time and at ease.',
    icon: 'heart',
    href: '/trip-configurator?purpose=Marriage%20transportation',
    linkLabel: 'Plan wedding travel',
  },
  {
    id: 'group',
    title: 'Group Tours',
    short: 'One coach. One shared story.',
    description:
      'Friends, families, associations and senior-citizen groups travel comfortably together with a single point of contact and a clear plan.',
    icon: 'users',
    href: '/trip-configurator?purpose=Group%20tour',
    linkLabel: 'Plan a group tour',
  },
  {
    id: 'luxury',
    title: 'Luxury Bus Rentals',
    short: 'The coach you need, on your dates',
    description:
      'Full-coach hire for outstation trips, events and corporate movements. We confirm the exact vehicle, layout and amenities in writing before you travel.',
    icon: 'bus',
    href: '/buses',
    linkLabel: 'View our coaches',
  },
  {
    id: 'custom',
    title: 'Customized Travel Packages',
    short: 'Your itinerary, shaped around you',
    description:
      'A route, a date and a group of people — tell us what you have in mind and we will shape a comfortable, practical travel plan around it.',
    icon: 'compass',
    href: '/trip-configurator?purpose=Customized%20travel%20package',
    linkLabel: 'Build your trip',
  },
]

export const trustPoints = [
  { label: 'Serving pilgrims & families since', value: '1995' },
  { label: 'Google rating', value: '5.0 ★', note: '26 reviews' },
  { label: 'Kashi Yatra stops mapped', value: '22', note: 'one sacred circuit' },
  { label: 'Direct WhatsApp line', value: '1:1', note: 'no call centres' },
]

// Verbatim excerpts from public Google reviews shown on the listing (stars and dates
// as displayed there). Reviewer names were not shown in the retrieved listing data.
export const testimonials = [
  {
    quote:
      'I have traveled multiple times with Sri Vijaya Durga Travels, and each time the experience has been consistent. The buses are well maintained, the drivers are professional, and the service is reliable. They keep passengers informed about departure and arrival timings, which shows their professionalism. It’s one of the best travel services I have used.',
    rating: 5,
    date: '2026-03-03',
    source: 'Google review',
  },
  {
    quote:
      'Sri Vijaya Durga Travels offers great value for money. The ticket pricing is reasonable compared to the quality of service they provide. The seats were reclining and comfortable, and the journey was smooth without any inconvenience. I had a good night’s sleep during the trip, which shows how comfortable it was. I would happily recommend this travel service to friends and family.',
    rating: 5,
    date: '2026-03-03',
    source: 'Google review',
  },
  {
    quote:
      'Best quality busses and good management by the staff and loved the service provided by this travels',
    rating: 5,
    date: '2026-03-09',
    source: 'Google review',
  },
]

export const aboutHighlights = [
  {
    title: 'Luxury 2+2 Coaches',
    description: 'Comfort-first coach travel with 2+2 seating options, chosen to suit your group and the road ahead.',
  },
  {
    title: 'Safe & On-Time',
    description: 'A disciplined approach to departures, rest breaks and arrival planning — because your time and safety matter.',
  },
  {
    title: 'Experienced Drivers',
    description: 'Road-seasoned drivers who know the highways, the hill bends and the pace that long journeys demand.',
  },
  {
    title: '24×7 Support',
    description: 'A direct line to our team before, during and after your journey — day or night.',
  },
]
