# Data Provenance

This document records **where every fact, coordinate, quote and number on the site comes from** — and where the site deliberately says nothing because a fact could not be verified. The guiding rule is simple: *show what is known, never invent what is not.*

## Source hierarchy

1. **Client brief** — business identity, services, brand direction, page requirements.
2. **SVDT's public listings** — Google Business Profile (including address, coordinates, rating and review excerpts) and the redBus operator profile/gallery. Public listing data was accessed in **December 2026**.
3. **Openly licensed and official reference material** — Wikimedia Commons destination photographs, one official temple-website photograph, and the India locator base map (see [CREDITS.md](../CREDITS.md)).
4. **SVDT yatra flyer & editorial planning** — the Kashi Yatra stop order follows SVDT's Telugu flyer supplied in 2026 (`design-assets/source/reference/locations.jpeg`, "22 kshetralu"). Where the flyer names a city rather than a shrine ("Allahabad", "Prayag"), the shrine is identified editorially and disclosed below. The short route sequences of the other four tours remain editorial planning sequences, published without invented distances, durations or timings.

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

SVDT's own earlier website (archived 23 Feb 2023 via the Wayback Machine) was reviewed during early research; its outdated template copy was not migrated, and the 2023 logo/favicon stand-ins it supplied have been retired in favour of the current official logo supplied by SVDT in 2026.

---

## 2. Signature routes & stops

Exactly **five** tours are published, all in `src/data/tours.js`. Each stop is a reference to a destination record (`src/data/destinations.js`), and each stop carries a `role` that controls colour, legend and map views.

| # | Slug | Tour | Stops | Provenance |
| --- | --- | --- | --- | --- |
| 1 | `srisailam-mallikarjuna-jyotirlinga` | Srisailam Mallikarjuna Jyotirlinga | 1 Rajamahendravaram (start) → 2 Vijayawada (en route) → 3 Srisailam (final) | Editorial planning sequence |
| 2 | `kashi-yatra` | Sri Kashi Yatra | 22 stops (see below) | SVDT yatra flyer (`locations.jpeg`, 2026) |
| 3 | `rameshwaram-ramanathaswamy` | Rameswaram Ramanathaswamy | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Rameswaram (final); 1 extra gallery frame (temple corridor) | Editorial planning sequence |
| 4 | `sabarimala-ayyappa-swamy` | Sabarimala Ayyappa Swamy | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Sabarimala (final); 1 extra gallery frame (the eighteen steps) | Editorial planning sequence |
| 5 | `shirdi-sai-baba-darshan` | Shirdi Sai Baba Darshan | 1 Rajamahendravaram → 2 Vijayawada (en route) → 3 Shirdi (final) | Editorial planning sequence |

No departure dates, prices, seat availability, travel durations, kilometre distances or darshan timings are asserted anywhere for these routes. Planning notes describe practical considerations (temple schedules set locally, queue variation, rest breaks) without stating specific times.

### Kashi Yatra — the 22-stop circuit

The stop order follows **SVDT's own Telugu yatra flyer** supplied in 2026 with the change request (`design-assets/source/reference/locations.jpeg`). The flyer numbers 22 kshetralu, beginning at Annavaram and concluding at Rajamahendravaram with a Ganga pooja:

- **Outbound (stops 01–10)** — 1 Annavaram → 2 Anakapalli → 3 Simhachalam → 4 Arasavalli → 5 Srikurmam → 6 Sri Mukhalingam → 7 Bhubaneswar → 8 Konark → 9 Puri → 10 Sakshi Gopal. East coast temples through Odisha.
- **Darshan (stops 11–16)** — 11 Dakshineswar → 12 Kolkata Kalighat → 13 Gaya → 14 Bodh Gaya → 15 Kashi → 16 Ayodhya. The darshan heartland of Kolkata, Bihar and Uttar Pradesh.
- **Return (stops 17–22)** — 17 Allahabad → 18 Triveni Sangamam → 19 Prayag → 20 Kanaka Mahalakshmi → 21 Kailasa Giri → 22 Rajamahendravaram (conclusion with Ganga pooja at home).

**Editorial identifications disclosed:** the flyer lists stops 17 and 19 by city name only. Stop 17 “Allahabad” is published as **Alopi Devi Mandir** (`alopiDevi`, Alopibagh, Prayagraj) and stop 19 “Prayag” as **Mankameshwar Temple** (`mankameshwar`, Prayagraj) — two well-known shrines that fit the Prayagraj sequence after the Triveni Sangam. Stops 15 “Kashi”, 18 “Triveni Sangamam”, 20 “Kanaka Mahalakshmi” and 21 “Kailasa Giri” are published as Kashi Vishwanath Temple, Triveni Sangam, Sri Kanaka Mahalakshmi Ammavari Devasthanam and Kailasagiri respectively. Confirm these identifications with SVDT if the flyer is ever revised.

On the map, the solid outbound route polyline runs from stop 1 to stop 16 and the dashed return route runs from stop 16 through stop 22. Crowded markers are de-overlapped in screen space and joined to their true positions by dashed leader lines; the map offers All India plus Outbound, Darshan and Return leg views. The tour page carries the planning note: *"The 22-stop sequence follows the yatra flyer; final order is reviewed with your group around darshan timings, traffic and temple schedules."*

The flyer also carries a fare, a duration and blank date fields. Those commercial details were **not** requested for the website and are deliberately **not** published anywhere on the site; confirm current fares and departure dates with SVDT directly.

To change the circuit later, edit `kashiStops` in `src/data/tours.js` — counts, map, legends and legs all derive from that list.

---

## 3. Destinations, coordinates & map geometry

`src/data/destinations.js` is the single source of truth for the **27 destination records** (the 22 Kashi-circuit stops including Rajamahendravaram, en-route Vijayawada for the other four tours, plus Srisailam, Rameswaram, Sabarimala and Shirdi). `src/data/tours.js` adds two route gallery frames (the Rameswaram corridor and Sabarimala's eighteen steps), giving **29 unique destination photographs** in `public/images/destinations/`. Each destination record holds:

- `lat`, `lng` — approximate coordinates of the temple/town/landmark, used only to place markers and route lines on a schematic map.
- one `image` + `imageAlt` — a unique photo of that specific place (no image is shared across destinations).
- `description`, `experiences`, `place` — contextual copy written for this site from general knowledge of each place; no opening hours, entry fees or distances are stated.

Notes:

- **Rajamahendravaram** uses city coordinates `17.0005, 81.804` for the map marker, while the office listing pin at Gokavaram Bus Stand is `17.0088322, 81.770846` (used for the Contact map and JSON-LD).
- Map projection bounds are **N 37.5°, S 5.0°, W 67.0°, E 99.0°** on the Commons India locator (viewBox `0 0 1500 1614.844`). The map is explicitly labelled *"indicative and not to scale"*.
- The Kashi map's leg views, label placement, de-overlap pass and leader lines are presentation logic in `src/components/KashiMap.jsx`; route lines always use the true projected coordinates above.
- Coordinates for the new Kashi stops are approximate town/temple coordinates (Wikipedia/Wikidata/OpenStreetMap reference points). Alopi Devi Mandir (`alopiDevi`) and Mankameshwar Temple (`mankameshwar`) are editorial identifications of flyer stops 17 and 19, as disclosed above.
- All destination photographs come from Wikimedia Commons except `kanakaMahalakshmi`, which uses one image from the temple's official website (`https://skmlt.in/`) because no suitable freely licensed photo was available; see [CREDITS.md](../CREDITS.md).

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
| SVDT Kashi Yatra flyer (`locations.jpeg`) | Supplied in 2026 | 22-stop order follows the flyer; city-name stops 17/19 identified editorially; flyer fare/duration/dates intentionally not published |
| Current official SVDT logo | Supplied in 2026 (`logobus.jpeg`) | Used as supplied (margin trimmed only); favicon cropped from the same crest |
| Reuse permission for Kanaka Mahalakshmi temple photo | Not yet confirmed | Official temple website image credited and flagged in CREDITS.md; confirm or replace before launch |
| High-resolution original coach photos | Not supplied | Five cropped redBus gallery photos used |
| Production domain | Unconfirmed | Placeholder `https://www.srivijayadurgatravels.com` (override with `VITE_SITE_URL`; update `index.html`) |
| Per-file Wikimedia licence & author | Fetched for the 16 new 2026 photos; not yet verified for every older file | Each photo links to its Commons page; verify and record before launch |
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
