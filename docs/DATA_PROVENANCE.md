# Data Provenance

This document records **where every fact, coordinate, quote and number on the site comes from** — and where the site deliberately says nothing because a fact could not be verified. The guiding rule is simple: *show what is known, never invent what is not.*

## Source hierarchy

1. **Client brief** — business identity, services, brand direction, page requirements.
2. **SVDT's public listings** — Google Business Profile (including address, coordinates, rating and review excerpts) and the redBus operator profile/gallery. Public listing data was accessed in **December 2026**.
3. **Openly licensed reference material** — Wikimedia Commons destination photographs and the India locator base map (see [CREDITS.md](../CREDITS.md)).
4. **Editorial planning** — where no SVDT source existed (most importantly the Kashi stop order and the short route sequences of the other four tours), a reasonable planning sequence is published and clearly framed as a plan, without invented distances, durations or timings.

Where a value is unknown, the data model stores `null`, an explicit "to be confirmed" phrase, or omits the field entirely. UI text matches that honesty (for example *"Confirmed in your written quotation"*, *"call/WhatsApp to confirm"*).

---

## 1. Business identity & contact

| Field | Value used | Source / status |
| --- | --- | --- |
| Trading name | Sri Vijaya Durga Travels (SVDT) | Client brief |
| Established | **1995** | Client brief; stated on the About page and in JSON-LD `foundingDate` |
| Founder | **Adiredy Satyanarayana Guruswamy** — "Founder · Sri Vijaya Durga Travels" | Client brief (About page founder section) |
| Address | Shop No. 7, Municipal Shopping Complex, Gokavaram Bus Stand, Lakshmivarapu Pet, Seshayya Metta, Rajamahendravaram, Andhra Pradesh 533104 | Client brief + SVDT's Google Business Profile listing |
| Primary phone / WhatsApp | **+91 70132 17789** (`tel:+917013217789`, `wa.me/917013217789`) | Client brief |
| Alternate phones | **+91 94403 90177**, **+91 79818 55083** | Client brief |
| Coordinates | **17.0088322, 81.770846** | SVDT Google Business Profile (listing pin at Gokavaram Bus Stand) |
| Google place ID | `ChIJY3Lv6JulNzoR3kfb8th3CKE` | Google Maps listing URL |
| Google rating | **5.0 / 5 from 26 reviews**, "accessed December 2026" | Google Business Profile listing at build time; displayed with the access date and JSON-LD `aggregateRating` |
| Review excerpts (3) | Verbatim 5-star text dated 2026-03-03 (×2) and 2026-03-09 | Public Google reviews shown on the listing; reviewer names were not present in the retrieved listing data and are omitted |
| Business hours | **Not published** — `hours: null`; the Contact page says *"Call or WhatsApp to confirm"* | No verified hours were available |
| Email address | **Not published** — none shown on the site | No verified email was available |
| Services | Pilgrimage tours, marriage transportation, group tours, luxury bus rentals, customized travel packages | Client brief (`src/data/business.js` → `services`) |

### Operators with similar names — explicitly **not** sources

Search results for "Sri Vijaya Durga Travels" surface several unrelated businesses, including `sreevijaydurgatravels.in` (Guntur), Sri Vijaya Durga Car Travels, and Hyderabad's Sree Vijaya Durga Tours & Travels. None of their content, phone numbers, addresses, routes, photos or reviews were used. Only material belonging to SVDT at Gokavaram Bus Stand, Rajamahendravaram, was used.

SVDT's own earlier website (archived 23 Feb 2023 via the Wayback Machine) was consulted **only** to retrieve the operator-published logo and favicon. Its outdated template copy was not migrated.

---

## 2. Signature routes & stops

Exactly **five** tours are published, all in `src/data/tours.js`. Each stop is a reference to a destination record (`src/data/destinations.js`), and each stop carries a `role` that controls colour, legend and map views.

| # | Slug | Tour | Stops | Provenance |
| --- | --- | --- | --- | --- |
| 1 | `srisailam-mallikarjuna-jyotirlinga` | Srisailam Mallikarjuna Jyotirlinga | 1 Rajamahendravaram (start) → 2 Vijayawada (en route) → 3 Srisailam (final) | Editorial planning sequence |
| 2 | `kashi-yatra` | Sri Kashi Yatra | 22 stops (see below) | Editorial planning sequence |
| 3 | `rameshwaram-ramanathaswamy` | Rameswaram Ramanathaswamy | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Rameswaram (final); 1 extra gallery frame (temple corridor) | Editorial planning sequence |
| 4 | `sabarimala-ayyappa-swamy` | Sabarimala Ayyappa Swamy | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Sabarimala (final); 1 extra gallery frame (the eighteen steps) | Editorial planning sequence |
| 5 | `shirdi-sai-baba-darshan` | Shirdi Sai Baba Darshan | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Shirdi (final) | Editorial planning sequence |

No departure dates, prices, seat availability, travel durations, kilometre distances or darshan timings are asserted anywhere for these routes. Planning notes describe practical considerations (temple schedules set locally, queue variation, rest breaks) without stating specific times.

### Kashi Yatra — the 22-stop circuit

**No original SVDT Kashi map, route sheet or stop list was supplied.** The 22-stop circuit below is an editorial planning sequence built from the geography of the pilgrimage, published transparently as a plan:

- **Outbound (stops 1–8)** — Rajamahendravaram → Vijayawada → Yadadri → Koradi → Jabalpur (Bhedaghat) → Chitrakoot → Prayagraj → Ayodhya. Road from the Godavari through the Deccan and Bundelkhand toward the Ganga plain.
- **Kashi Darshan (stops 9–18)** — Annapurna → Vishalakshi → Kaal Bhairav → Sankat Mochan → Durga Kund → Tulsi Manas → New Vishwanath (BHU) → Dashashwamedh → Manikarnika → Kashi Vishwanath (final destination of the outbound journey). Ten shrines in Varanasi, ordered as a compact old-city darshan cluster.
- **Return (stops 19–22)** — Sarnath → Gaya (Vishnupad) → Bodh Gaya → Bhadrachalam; the route then closes back at Rajamahendravaram.

On the map, Sarnath sits close to Varanasi and joins the fanned Kashi view. The outbound route polyline runs through stops 1 to 18; the dashed return route runs from 18 (Kashi Vishwanath) through 19–22 and back to 1. The stop list panel on the tour page also carries the planning note: *"The 22-stop sequence shown is our planned yatra circuit; final order is reviewed with your group around darshan timings, traffic and temple schedules."*

**Action before launch:** review this sequence with SVDT. If they have an official circuit, edit `kashiStops` in `src/data/tours.js` — counts, map, legends and legs all derive from that list.

---

## 3. Destinations, coordinates & map geometry

`src/data/destinations.js` is the single source of truth for the **26 destination records** (the 22 Kashi-circuit stops — including Rajamahendravaram and en-route Vijayawada — plus Srisailam, Rameswaram, Sabarimala and Shirdi). `src/data/tours.js` adds two route gallery frames (the Rameswaram corridor and Sabarimala's eighteen steps), giving **28 unique destination photographs** in `public/images/destinations/`. Each destination record holds:

- `lat`, `lng` — approximate coordinates of the temple/town/landmark, used only to place markers and route lines on a schematic map.
- one `image` + `imageAlt` — a unique photo of that specific place (no image is shared across destinations).
- `description`, `experiences`, `place` — contextual copy written for this site from general knowledge of each place; no opening hours, entry fees or distances are stated.

Notes:

- **Rajamahendravaram** uses city coordinates `17.0005, 81.804` for the map marker, while the office listing pin at Gokavaram Bus Stand is `17.0088322, 81.770846` (used for the Contact map and JSON-LD).
- Map projection bounds are **N 37.5°, S 5.0°, W 67.0°, E 99.0°** on the Commons India locator (viewBox `0 0 1500 1614.844`). The map is explicitly labelled *"indicative and not to scale"*.
- The Kashi map's fanned layout (slot positions, leader lines, de-overlap seeds) is presentation logic in `src/components/KashiMap.jsx`; route lines always use the true projected coordinates above.

---

## 4. Fleet

Source: **SVDT's public redBus operator gallery** (`https://www.redbus.in/travels/sri-vijaya-durga-travels`).

- redBus lists SVDT's coach types only at operator level: **"NON A/C Push Back (2+2)"** and **"NON A/C Seater (2+2)"**.
- No per-vehicle capacity, registration number, chassis model, year, mileage or amenity fitment (charging points, water, blankets, washroom, AC) is published on that profile. The fleet records therefore say **"Confirmed in your written quotation"** for capacity and **"Confirmed for the allocated vehicle before departure"** for amenities.
- What *is* stated per record is limited to what the corresponding photo shows (livery, window branding, visible 2+2 aisle/seating, curtains on berths, roof unit). The `observed` field in `src/data/fleet.js` describes exactly that.
- The file `bus-front-white.webp` shows a dark-bodied coach with yellow/orange line livery, so its record is named **"Midnight & Gold Line Coach"**; the file name is historical only.

---

## 5. Pricing, availability & booking

Nothing on the site quotes a price, discount, offer or availability. No JSON-LD `Offer`/`priceRange` is emitted. Every form and CTA is an **enquiry** that opens WhatsApp prefilled with the visitor's details, with the explicit statement that an enquiry does not confirm a booking. Fare and availability are requested from SVDT in the composed message (`"Please share availability, the coach you would suggest, the fare and the next steps"`).

---

## 6. Deliberately absent or unverified

| Item | Status | How the site handles it |
| --- | --- | --- |
| Business hours | Unverified | Not displayed; "Call or WhatsApp to confirm" |
| Email address | Not available | Not displayed; WhatsApp/phone only |
| Prices / offers / discounts | Not provided | Never displayed; requested in the WhatsApp enquiry |
| Availability / booking engine | None | Enquiry-only WhatsApp deep links |
| Distances (km) & travel durations | Not verified | Not stated anywhere; maps are "indicative and not to scale" |
| Darshan / aarti timings | Set locally by temple administrations | Not stated as fact; planning notes say timings are confirmed locally |
| Per-vehicle capacity / registration / model | Not published | "Confirmed in your written quotation" |
| Original SVDT Kashi map | Not supplied | Editorial 22-stop planning sequence, clearly framed as a plan |
| Current official SVDT logo | Not supplied | Archived 2023 operator logo used; swap-in path documented in CREDITS.md |
| High-resolution original coach photos | Not supplied | Five cropped redBus gallery photos used |
| Production domain | Unconfirmed | Placeholder `https://www.srivijayadurgatravels.com` (override with `VITE_SITE_URL`; update `index.html`) |
| Per-file Wikimedia licence & author | Not yet fetched for every file | Each photo links to its Commons page; verify and record before launch |
| Sitemap / robots.txt | Not added | Listed in README pre-launch checklist |

---

## 7. Where to update things

| What | File |
| --- | --- |
| Address, phones, WhatsApp, geo, rating, hours, reviews, services | `src/data/business.js` |
| Destinations, coordinates, photos, alt text, descriptions | `src/data/destinations.js` |
| Tours, stop order and roles, planning notes, legs | `src/data/tours.js` |
| Fleet records and observed-only specs | `src/data/fleet.js` |
| Attribution / photo credits | `src/data/credits.js`, `CREDITS.md` |
| Base SEO meta & `TravelAgency` JSON-LD | `index.html` |
| Per-route titles, descriptions, canonicals | `src/lib/seo.js` (called from each page) |
| Image pipeline / crops | `scripts/optimize-images.mjs` |
