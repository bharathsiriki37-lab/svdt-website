/**
 * Fleet records. Every photo is an actual image from Sri Vijaya Durga Travels'
 * public redBus operator gallery. Only what can be seen in the photo, or is
 * stated on the operator's public redBus profile, is asserted here. Per-vehicle
 * capacity, registration and amenity fitments are deliberately not invented:
 * they are confirmed in the written quotation before a trip is locked in.
 */
export const fleet = [
  {
    id: 'maroon-livery',
    name: 'Maroon Livery Coach',
    tag: 'Exterior · Front record',
    image: '/images/fleet/bus-front-maroon.webp',
    imageAlt: 'Front view of a maroon SVDT coach with Sri Vijayadurga windshield branding and floral decorations',
    observed:
      'Maroon front livery with SVDT windshield branding, floral motifs and decorative front decals.',
    configuration:
      'SVDT’s public redBus profile lists Non-A/C 2+2 seater and 2+2 push-back coach types. The exact layout is confirmed for the vehicle allocated to you.',
    capacity: 'Confirmed in your written quotation',
    amenities: 'Confirmed for the allocated vehicle before departure',
    chips: ['SVDT windshield branding', 'Maroon livery', 'Decorative front motifs'],
  },
  {
    id: 'classic-white-line',
    name: 'Midnight & Gold Line Coach',
    tag: 'Exterior · Front three-quarter record',
    image: '/images/fleet/bus-front-white.webp',
    imageAlt: 'Front three-quarter view of a dark-bodied SVDT coach with yellow line livery and SVDT branding',
    observed:
      'Dark grey body with yellow-and-orange line livery, SVDT windscreen branding, star decals and a roof-mounted unit visible on top.',
    configuration:
      'SVDT’s public redBus profile lists Non-A/C 2+2 seater and 2+2 push-back coach types. The exact layout is confirmed for the vehicle allocated to you.',
    capacity: 'Confirmed in your written quotation',
    amenities: 'Confirmed for the allocated vehicle before departure',
    chips: ['Dark body, yellow lines', 'SVDT windscreen branding', 'Roof-mounted unit'],
  },
  {
    id: 'blue-wave',
    name: 'Blue Wave Coach',
    tag: 'Exterior · Side profile record',
    image: '/images/fleet/bus-blue-wave.webp',
    imageAlt: 'Side profile of a blue and white SVDT coach with sweeping wave graphics',
    observed:
      'Blue-and-white body with sweeping wave graphics and a tall side-window line.',
    configuration:
      'The photo records a coach from SVDT’s redBus gallery. The exact seating layout of the vehicle allocated to your trip is confirmed before departure.',
    capacity: 'Confirmed in your written quotation',
    amenities: 'Confirmed for the allocated vehicle before departure',
    chips: ['Blue-and-white livery', 'Wave graphics', 'Tall side windows'],
  },
  {
    id: 'rose-seater',
    name: 'Rose Seater Interior',
    tag: 'Interior · Seater record',
    image: '/images/fleet/bus-interior-rose.webp',
    imageAlt: 'Interior aisle of an SVDT coach with rose-coloured seat covers branded Sri Vijayadurga',
    observed:
      'Rose seat covers carrying SVDT branding, 2+2 seating either side of a central aisle, and green carpet.',
    configuration: '2+2 seater layout visible in the photograph.',
    capacity: 'Confirmed in your written quotation',
    amenities:
      'Ask us to confirm push-back seats, charging points, water and air-conditioning for your allocated coach.',
    chips: ['2+2 seater layout', 'SVDT-branded seat covers', 'Central aisle'],
  },
  {
    id: 'blue-curtain-sleeper',
    name: 'Blue Curtain Sleeper Interior',
    tag: 'Interior · Sleeper record',
    image: '/images/fleet/bus-interior-sleeper.webp',
    imageAlt: 'Interior of an SVDT sleeper coach with curtained berths and blue privacy curtains',
    observed:
      'Curtained berths with blue privacy curtains and a central aisle.',
    configuration:
      'Sleeper interior shown. Berth count and berth type are confirmed for the vehicle allocated to you.',
    capacity: 'Confirmed in your written quotation',
    amenities:
      'Ask us to confirm blankets, charging points and washroom availability for your allocated coach.',
    chips: ['Curtained berths', 'Blue privacy curtains', 'Central aisle'],
  },
]

export const fleetPromises = [
  {
    title: 'The photo is our coach',
    text: 'Every image on this page comes from Sri Vijaya Durga Travels’ own public coach gallery — not a stock bus.',
  },
  {
    title: 'The right coach for the group',
    text: 'Seater or sleeper, small group or large, we match the vehicle to your route, group size and comfort needs.',
  },
  {
    title: 'Written confirmation',
    text: 'Before you travel we confirm the allocated vehicle, seating layout, capacity and available amenities in writing.',
  },
]
