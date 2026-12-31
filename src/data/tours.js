import { destinations as d } from './destinations'

const stop = (destination, role, extra = {}) => ({ destination, role, ...extra })

/**
 * Route sequence for the Sri Kashi Yatra (22 kshetralu), taken from the
 * operator's yatra flyer: Annavaram first, Rajamahendravaram last.
 *
 * Outbound (01–10) runs along the east coast and through Odisha; Darshan
 * (11–16) covers Kolkata, Gaya, Kashi and Ayodhya; Return (17–22) comes back
 * through Prayagraj and Visakhapatnam, concluding at Rajamahendravaram with a
 * Ganga pooja. The final order is always reviewed with the travelling group
 * around darshan timings and local conditions. Every stop carries its true
 * coordinates; KashiMap de-overlaps closely packed markers and offers leg
 * views for the outbound, darshan and return stretches.
 */
export const kashiStops = [
  stop('annavaram', 'start'),
  stop('anakapalli', 'outbound'),
  stop('simhachalam', 'outbound'),
  stop('arasavalli', 'outbound'),
  stop('srikurmam', 'outbound'),
  stop('mukhalingam', 'outbound'),
  stop('bhubaneswar', 'outbound'),
  stop('konark', 'outbound'),
  stop('puri', 'outbound'),
  stop('sakshigopal', 'outbound'),
  stop('dakshineswar', 'darshan'),
  stop('kalighat', 'darshan'),
  stop('gaya', 'darshan'),
  stop('bodhgaya', 'darshan'),
  stop('kashiVishwanath', 'darshan'),
  stop('ayodhya', 'darshan'),
  stop('alopiDevi', 'return'),
  stop('prayagraj', 'return'),
  stop('mankameshwar', 'return'),
  stop('kanakaMahalakshmi', 'return'),
  stop('kailasagiri', 'return'),
  stop('rajamahendravaram', 'final'),
]

export const roleLabels = {
  start: 'Start',
  outbound: 'Outbound',
  intermediate: 'En route',
  darshan: 'Darshan',
  final: 'Final / Home',
  return: 'Return journey',
}

export const kashiLegs = [
  {
    id: 'outbound',
    label: 'Outbound',
    range: 'Stops 01–10',
    title: 'East coast temples to Odisha',
    description:
      'Annavaram, Anakapalli, Simhachalam, Arasavalli, Srikurmam, Sri Mukhalingam, Lingaraj in Bhubaneswar, Konark, Puri and Sakshi Gopal.',
    roles: ['start', 'outbound'],
  },
  {
    id: 'darshan',
    label: 'Darshan',
    range: 'Stops 11–16',
    title: 'Kolkata, Gaya, Kashi and Ayodhya',
    description:
      'Dakshineswar and Kalighat in Kolkata, Vishnupad in Gaya, the Mahabodhi Temple at Bodh Gaya, Kashi Vishwanath and the Ram Janmabhoomi Mandir at Ayodhya.',
    roles: ['darshan'],
  },
  {
    id: 'return',
    label: 'Return',
    range: 'Stops 17–22',
    title: 'Prayagraj, Vizag and the road home',
    description:
      'Alopi Devi, Triveni Sangam and Mankameshwar in Prayagraj, Kanaka Mahalakshmi and Kailasagiri in Visakhapatnam, and the homecoming at Rajamahendravaram with a Ganga pooja.',
    roles: ['return', 'final'],
  },
]

export const tours = [
  {
    slug: 'srisailam-mallikarjuna-jyotirlinga',
    name: 'Srisailam Mallikarjuna Jyotirlinga',
    shortName: 'Srisailam',
    cardTitle: 'Srisailam Mallikarjuna',
    eyebrow: 'Andhra Pradesh · Jyotirlinga & Shakti Peetha',
    location: 'Srisailam, Nandyal district, Andhra Pradesh',
    theme: 'Jyotirlinga & Shakti Peetha',
    image: d.srisailam.image,
    imageAlt: d.srisailam.imageAlt,
    summary:
      'One of the twelve Jyotirlingas and the seat of Goddess Bhramaramba, set in the Nallamala hills above the Krishna.',
    overview: [
      'Srisailam is where the Mallikarjuna Jyotirlinga and the Bhramaramba Shakti Peetha share one sacred hill. Our route travels south from Rajamahendravaram, pausing at Kanaka Durga in Vijayawada before climbing into the Nallamala forest for darshan.',
      'It is a deeply grounding journey — Shiva and Shakti together — with the Krishna river winding below the temple town. We plan the drive, breaks and darshan day around your group, and keep the pace unhurried.',
    ],
    highlights: [
      'Mallikarjuna Jyotirlinga darshan',
      'Bhramaramba Shakti Peetha',
      'Scenic Nallamala forest drive',
      'Krishna river and Srisailam hills',
    ],
    planningNotes: [
      'Darshan timings and queue arrangements depend on temple schedules and crowd levels.',
      'The hill route has many bends; our drivers plan rest breaks carefully.',
      'Tell us your preferred darshan day and we will build the departure around it.',
    ],
    bestFor: 'Devotees seeking Jyotirlinga and Shakti darshan in a single journey',
    start: 'rajamahendravaram',
    primaryDestination: 'srisailam',
    featured: false,
    stops: [stop('rajamahendravaram', 'start'), stop('vijayawada', 'intermediate'), stop('srisailam', 'final')],
    gallery: [],
  },
  {
    slug: 'kashi-yatra',
    name: 'Sri Kashi Yatra',
    shortName: 'Kashi',
    cardTitle: 'Sri Kashi Yatra',
    eyebrow: 'Andhra · Odisha · Bengal · Uttar Pradesh · 22 Kshetralu',
    location: 'Varanasi, Uttar Pradesh — a 22-kshetra circuit from Rajamahendravaram',
    theme: '22 Kshetralu · Jyotirlinga · Shakti Peetha · Ganga',
    image: d.kashiVishwanath.image,
    imageAlt: d.kashiVishwanath.imageAlt,
    summary:
      'The complete 22-kshetra Kashi Yatra mapped from the Godavari to Kashi Vishwanath and home again — east coast temples, Odisha, Kolkata, Gaya, Kashi, Ayodhya and Prayagraj.',
    overview: [
      'Our Kashi Yatra follows the 22-kshetra circuit: the east coast and Odisha temples from Annavaram to Simhachalam, Arasavalli, Srikurmam, Sri Mukhalingam, Lingaraj in Bhubaneswar, Konark, Puri and Sakshi Gopal; onward through Dakshineswar and Kalighat in Kolkata to Gaya, Bodh Gaya, Kashi Vishwanath and Ayodhya; then back through Alopi Devi, Triveni Sangam and Mankameshwar in Prayagraj and Kanaka Mahalakshmi and Kailasagiri in Visakhapatnam, concluding at Rajamahendravaram with a Ganga pooja.',
      'The map below is the complete circuit, stop by stop. Select any marker or name to see its photograph, place and the experience that awaits. Every departure is planned personally around your dates, group size and darshan priorities — nothing is auto-booked.',
    ],
    highlights: [
      '22 kshetralu on one mapped circuit',
      'Kashi Vishwanath, Gaya, Bodh Gaya and Ayodhya',
      'Dakshineswar, Kalighat and Odisha’s great temples',
      'Interactive route map and stop-by-stop photos',
    ],
    planningNotes: [
      'Kashi Vishwanath darshan timings, aarti slots and queue arrangements are set by the temple administration and confirmed locally on arrival.',
      'The 22-stop sequence follows the yatra flyer; final order is reviewed with your group around darshan timings, traffic and temple schedules.',
      'Comfortable walking shoes help at the hill temples and long stone corridors. Carry a valid photo ID for all adult travellers.',
      'Dress modestly for temple entry and follow local photography rules at each kshetram.',
    ],
    bestFor: 'Pilgrims who want the complete 22-kshetra Kashi Yatra with en-route darshan across the east coast',
    start: 'rajamahendravaram',
    primaryDestination: 'kashiVishwanath',
    featured: true,
    stops: kashiStops,
    gallery: [],
  },
  {
    slug: 'rameshwaram-ramanathaswamy',
    name: 'Rameswaram Ramanathaswamy',
    shortName: 'Rameswaram',
    cardTitle: 'Rameswaram Ramanathaswamy',
    eyebrow: 'Tamil Nadu · Char Dham & Jyotirlinga',
    location: 'Rameswaram, Ramanathapuram district, Tamil Nadu',
    theme: 'Jyotirlinga · Char Dham',
    image: d.rameshwaram.image,
    imageAlt: d.rameshwaram.imageAlt,
    summary:
      'The Ramanathaswamy Temple, its painted corridors and the island breezes of Rameswaram — a Char Dham and Jyotirlinga in one.',
    overview: [
      'Rameswaram is where Lord Rama is said to have worshipped Shiva after the war in Lanka — a Char Dham and one of the twelve Jyotirlingas. Our circuit leaves Rajamahendravaram via Kanaka Durga in Vijayawada and continues south to the island.',
      'At the temple, the long corridors and the twenty-two teerthams within its walls shape a slow, immersive darshan. We keep the road days balanced so you arrive with time and energy for the temple.',
    ],
    highlights: [
      'Ramanathaswamy Jyotirlinga darshan',
      'The temple’s grand painted corridors',
      'The twenty-two teerthams within the temple',
      'Pamban island and coastal Tamil Nadu',
    ],
    planningNotes: [
      'Temple darshan and teertham bathing timings vary through the day; we plan arrivals with local guidance.',
      'Carry a change of clothes and a small towel if you wish to take the teertham bath.',
      'Dhanushkodi and other local add-ons can be discussed when you enquire; they are not included unless confirmed in writing.',
    ],
    bestFor: 'Pilgrims completing Char Dham or seeking the southern Jyotirlinga',
    start: 'rajamahendravaram',
    primaryDestination: 'rameshwaram',
    featured: false,
    stops: [stop('rajamahendravaram', 'start'), stop('vijayawada', 'intermediate'), stop('rameshwaram', 'final')],
    gallery: [
      {
        image: '/images/destinations/rameshwaram-corridor.webp',
        alt: 'A second view down the painted pillared corridor of Ramanathaswamy Temple',
      },
    ],
  },
  {
    slug: 'sabarimala-ayyappa-swamy',
    name: 'Sabarimala Ayyappa Swamy',
    shortName: 'Sabarimala',
    cardTitle: 'Sabarimala Ayyappa Swamy',
    eyebrow: 'Kerala · Ayyappa Swamy Darshan',
    location: 'Sabarimala, Pathanamthitta district, Kerala',
    theme: 'Ayyappa Swamy Darshan',
    image: d.sabarimala.image,
    imageAlt: d.sabarimala.imageAlt,
    summary:
      'A disciplined pilgrimage to Lord Ayyappa at Sabarimala, planned around the temple’s season and your group’s vows.',
    overview: [
      'Sabarimala is a pilgrimage of preparation as much as travel. Our coach brings you from Rajamahendravaram through Vijayawada to the foot of the Western Ghats, with rest and hydration built into the journey.',
      'Darshan at the Ayyappa Swamy temple is subject to the temple’s pilgrimage season, virtual queue and the observances followed by your group. We help you plan the road around the dates you secure.',
    ],
    highlights: [
      'Ayyappa Swamy darshan',
      'Pamba river and the eighteen sacred steps',
      'Erumeli and the traditional pilgrimage route',
      'Group-friendly coach travel with planned rest breaks',
    ],
    planningNotes: [
      'Sabarimala darshan is governed by the Devaswom’s pilgrimage season and virtual queue; we plan around the dates you secure.',
      'Observe the traditional vows and dress code advised for your darshan.',
      'Tell us the size and composition of your group and we will suggest a suitable coach and rest plan.',
    ],
    bestFor: 'Devotees travelling as a family or group during the Sabarimala pilgrimage season',
    start: 'rajamahendravaram',
    primaryDestination: 'sabarimala',
    featured: false,
    stops: [stop('rajamahendravaram', 'start'), stop('vijayawada', 'intermediate'), stop('sabarimala', 'final')],
    gallery: [
      {
        image: '/images/destinations/sabarimala-18-steps.webp',
        alt: 'The eighteen sacred steps leading up to the Sabarimala temple',
      },
    ],
  },
  {
    slug: 'shirdi-sai-baba-darshan',
    name: 'Shirdi Sai Baba Darshan',
    shortName: 'Shirdi',
    cardTitle: 'Shirdi Sai Baba Darshan',
    eyebrow: 'Maharashtra · Sai Baba Darshan',
    location: 'Shirdi, Ahmednagar district, Maharashtra',
    theme: 'Sai Baba Darshan',
    image: d.shirdi.image,
    imageAlt: d.shirdi.imageAlt,
    summary:
      'Sai Baba’s Samadhi Mandir at Shirdi — a soulful, unhurried pilgrimage from Rajamahendravaram.',
    overview: [
      'Shirdi is the village where Sai Baba lived and taught, and the Samadhi Mandir draws devotees from across the world. Our route heads north-west from Rajamahendravaram, pausing at Kanaka Durga in Vijayawada, and arrives in Shirdi for darshan.',
      'We keep the schedule calm and practical, with time for the Samadhi Mandir, Dwarkamai and Chavadi — the simple places where Sai Baba’s way of life is remembered.',
    ],
    highlights: [
      'Sai Baba Samadhi Mandir darshan',
      'Dwarkamai and Chavadi',
      'Shirdi village walk',
      'Relaxed group coach travel',
    ],
    planningNotes: [
      'Darshan queues can be long on weekends and festivals; we will plan your arrival with that in mind.',
      'Samadhi Mandir darshan timings are set by the Shri Saibaba Sansthan Trust.',
      'Add-ons such as Shani Shingnapur can be discussed before we confirm your plan.',
    ],
    bestFor: 'Sai devotees and families seeking a calm, well-paced Shirdi darshan',
    start: 'rajamahendravaram',
    primaryDestination: 'shirdi',
    featured: false,
    stops: [stop('rajamahendravaram', 'start'), stop('vijayawada', 'intermediate'), stop('shirdi', 'final')],
    gallery: [],
  },
]

export const tourBySlug = Object.fromEntries(tours.map((t) => [t.slug, t]))

export const getStopDestination = (tourStop) => d[tourStop.destination]
