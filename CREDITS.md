# Credits & Asset Sources

This site is built around **real SVDT photographs** and openly licensed destination photography. Nothing here is AI-generated, no logo has been redrawn or stretched, and no stock coach or unrelated temple image is used.
The same attribution list is published in-product at [`/photo-credits`](src/pages/PhotoCredits.jsx) and the structured data lives in [`src/data/credits.js`](src/data/credits.js).

> **Before a public launch:** verify the licence and author of every Wikimedia Commons file listed below, confirm reuse permission for the redBus gallery photos with SVDT / redBus, and confirm permission for the one official temple-website photograph (Sri Kanaka Mahalakshmi) with the temple.

---

## 1. Brand assets — SVDT logo & favicon

| Asset | File used | Source | Notes |
| --- | --- | --- | --- |
| SVDT logo | `public/images/brand/svdt-logo.png` (source: `design-assets/source/brand/svdt-logo-2026.jpeg`) | **Official logo supplied by SVDT in 2026** (`logobus.jpeg`) | Official operator-supplied artwork (891 × 752 px output). Only the surrounding white margin was trimmed for the web asset; the logo sits on a white plate and is never recoloured, redrawn, stretched or AI-generated. The earlier 2023 archived logo has been retired. |
| Favicon | `public/images/brand/favicon.png` | Cropped from the same 2026 official logo (`logobus.jpeg`) | The temple crest from the supplied logo, padded to 64 × 64 px on white. Not redrawn or AI-generated. |

**Logo note.** The brief asked for SVDT's official logo. SVDT supplied `logobus.jpeg` in 2026; it replaces the earlier archived 2023 stand-in previously used on this site. To update the logo later, replace `design-assets/source/brand/svdt-logo-2026.jpeg`, adjust the crop boxes in `scripts/optimize-images.mjs` if needed, and run `npm run optimize:images`.

---

## 2. Fleet photographs — SVDT coaches

Every fleet image is an actual photograph from **Sri Vijaya Durga Travels' public redBus operator gallery**: [Sri Vijaya Durga Travels — operator gallery on redBus](https://www.redbus.in/travels/sri-vijaya-durga-travels).

| Record | Output | Source | Gallery tag | What the photo shows |
| --- | --- | --- | --- | --- |
| Maroon Livery Coach | `public/images/fleet/bus-front-maroon.webp` | `design-assets/source/bus/svdt-bus-front-maroon.webp` | Exterior · Front record | Maroon front livery with SVDT windshield branding, floral motifs and decorative front decals. |
| Midnight & Gold Line Coach | `public/images/fleet/bus-front-white.webp` | `design-assets/source/bus/svdt-bus-front-white.webp` | Exterior · Front three-quarter record | Dark grey body with yellow-and-orange line livery, SVDT windscreen branding, star decals and a roof-mounted unit visible on top. |
| Blue Wave Coach | `public/images/fleet/bus-blue-wave.webp` | `design-assets/source/bus/svdt-bus-blue-wave.webp` | Exterior · Side profile record | Blue-and-white body with sweeping wave graphics and a tall side-window line. |
| Rose Seater Interior | `public/images/fleet/bus-interior-rose.webp` | `design-assets/source/bus/svdt-bus-interior-rose.webp` | Interior · Seater record | Rose seat covers carrying SVDT branding, 2+2 seating either side of a central aisle, and green carpet. |
| Blue Curtain Sleeper Interior | `public/images/fleet/bus-interior-sleeper.webp` | `design-assets/source/bus/svdt-bus-interior-sleeper.webp` | Interior · Sleeper record | Curtained berths with blue privacy curtains and a central aisle. |

- **Processing.** `scripts/optimize-images.mjs` crops each photo to the coach or interior (removing redBus interface chrome), resizes to a web-friendly width and re-encodes as WebP in `public/images/fleet/`. Re-run with `npm run optimize:images`.
- **Rights.** The photographs belong to SVDT and/or their original photographers on redBus. They are used here as the operator's own gallery imagery; confirm written reuse permission with SVDT before public launch.
- **Resolution.** The public gallery images are small and carry redBus watermarks; they are suitable for a launch preview but should be replaced by original high-resolution SVDT photos when available.
- **Naming.** `bus-front-white.webp` shows a dark-bodied coach with yellow/orange line livery in the gallery, so it is catalogued as **"Midnight & Gold Line Coach"** — the file name was kept only for traceability.
- **Specs are not invented.** The public redBus profile lists only operator-level coach types ("NON A/C Push Back (2+2)" and "NON A/C Seater (2+2)"). Per-vehicle capacity, registration, model and amenity fitments are marked *"Confirmed in your written quotation"*. See [`docs/DATA_PROVENANCE.md`](docs/DATA_PROVENANCE.md).

---

## 3. Destination & route photographs — Wikimedia Commons and one official temple source

Each destination record owns **one unique photograph** of that place; no image is reused for a different destination. The two additional files are route gallery frames (Rameswaram corridor, Sabarimala steps). Every Wikimedia file links to its Commons page here and on the site's `/photo-credits` page; the single non-Commons photograph is credited to its official source.

| Destination record | Used for | Source |
| --- | --- | --- |
| `rajamahendravaram` | Rajamahendravaram (start and final homecoming) | [Sunset at Godavri.JPG](https://commons.wikimedia.org/wiki/File:Sunset_at_Godavri.JPG) |
| `vijayawada` | Kanaka Durga Temple, Vijayawada (en route on the other four tours) | [Kanakadurga Temple gopuram.jpg](https://commons.wikimedia.org/wiki/File:Kanakadurga_Temple_gopuram.jpg) |
| `annavaram` | Sri Satyanarayana Swamy Temple, Annavaram (stop 01) | [East gopuram at Annavaram Temple 01.jpg](https://commons.wikimedia.org/wiki/File:East_gopuram_at_Annavaram_Temple_01.jpg) |
| `anakapalli` | Sri Nookambika Ammavari Temple, Anakapalli (stop 02) | [Nookalamma Thalli Temple.jpg](https://commons.wikimedia.org/wiki/File:Nookalamma_Thalli_Temple.jpg) |
| `simhachalam` | Sri Varaha Lakshmi Narasimha Temple, Simhachalam (stop 03) | [Sri Varaha Lakshmi Narasimha temple, Simhachalam.jpg](https://commons.wikimedia.org/wiki/File:Sri_Varaha_Lakshmi_Narasimha_temple%2C_Simhachalam.jpg) |
| `arasavalli` | Sri Suryanarayana Swamy Temple, Arasavalli (stop 04) | [Arasavilli Sri Suryanarayanamurty Remple of Srikakulam. Andhrapradesh (4).JPG](https://commons.wikimedia.org/wiki/File:Arasavilli_Sri_Suryanarayanamurty_Remple_of_Srikakulam._Andhrapradesh_(4).JPG) |
| `srikurmam` | Sri Kurmanatha Temple, Srikurmam (stop 05) | [Srikurmam Temple view Srikakulam.jpg](https://commons.wikimedia.org/wiki/File:Srikurmam_Temple_view_Srikakulam.jpg) |
| `mukhalingam` | Sri Mukhalingeswara Swamy Temple, Mukhalingam (stop 06) | [Main entrance of the temple with Three Dome's.jpg](https://commons.wikimedia.org/wiki/File:Main_entrance_of_the_temple_with_Three_Dome%27s.jpg) |
| `bhubaneswar` | Lingaraj Temple, Bhubaneswar (stop 07) | [Lingaraj Temple , Bhubaneswar.jpg](https://commons.wikimedia.org/wiki/File:Lingaraj_Temple_,_Bhubaneswar.jpg) |
| `konark` | Konark Sun Temple (stop 08) | [Konarka Temple.jpg](https://commons.wikimedia.org/wiki/File:Konarka_Temple.jpg) |
| `puri` | Shri Jagannath Temple, Puri (stop 09) | [Shri Jagannath temple.jpg](https://commons.wikimedia.org/wiki/File:Shri_Jagannath_temple.jpg) |
| `sakshigopal` | Sri Sakshigopal Temple, Sakhigopal (stop 10) | [Gopalaji temple.jpg](https://commons.wikimedia.org/wiki/File:Gopalaji_temple.jpg) |
| `dakshineswar` | Dakshineswar Kali Temple, Kolkata (stop 11) | [Dakhineshwar Temple beside the Hoogly, West Bengal.JPG](https://commons.wikimedia.org/wiki/File:Dakhineshwar_Temple_beside_the_Hoogly,_West_Bengal.JPG) |
| `kalighat` | Kalighat Kali Temple, Kolkata (stop 12) | [Kalighat Kali Temple after renovation.jpg](https://commons.wikimedia.org/wiki/File:Kalighat_Kali_Temple_after_renovation.jpg) |
| `gaya` | Vishnupad Temple, Gaya (stop 13) | [Vishnupad Temple,Updated.jpg](https://commons.wikimedia.org/wiki/File:Vishnupad_Temple%2CUpdated.jpg) |
| `bodhgaya` | Mahabodhi Temple, Bodh Gaya (stop 14) | [Mahabodhitemple.jpg](https://commons.wikimedia.org/wiki/File:Mahabodhitemple.jpg) |
| `kashiVishwanath` | Kashi Vishwanath Temple, Varanasi (stop 15) | [Kashi Vishwanath Temple in 2025.jpg](https://commons.wikimedia.org/wiki/File:Kashi_Vishwanath_Temple_in_2025.jpg) |
| `ayodhya` | Shri Ram Janmabhoomi Mandir, Ayodhya (stop 16) | [Shri Ram Janambhoomi Mandir, Ayodhya Dham.jpg](https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg) |
| `alopiDevi` | Alopi Devi Mandir, Prayagraj — flyer stop 17 “Allahabad” | [Alop Shankari Devi Mandir.jpg](https://commons.wikimedia.org/wiki/File:Alop_Shankari_Devi_Mandir.jpg) |
| `prayagraj` | Triveni Sangam, Prayagraj (stop 18) | [NorthIndiaCircuit 250.jpg](https://commons.wikimedia.org/wiki/File:NorthIndiaCircuit_250.jpg) |
| `mankameshwar` | Mankameshwar Temple, Prayagraj — flyer stop 19 “Prayag” | [Golden domes of Mankameshwar Temple courtyard, Prayagraj (2026-12-24).jpg](https://commons.wikimedia.org/wiki/File:Golden_domes_of_Mankameshwar_Temple_courtyard%2C_Prayagraj_(2026-12-24).jpg) |
| `kanakaMahalakshmi` | Sri Kanaka Mahalakshmi Ammavari Devasthanam, Visakhapatnam (stop 20) | **Official temple website gallery:** [skmlt.in](https://skmlt.in/) (image `1.png`) |
| `kailasagiri` | Kailasagiri, Visakhapatnam (stop 21) | [Kailasagiri.jpg](https://commons.wikimedia.org/wiki/File:Kailasagiri.jpg) |
| `srisailam` | Mallikarjuna Temple, Srisailam | [Entrance of Srisailam temple.jpg](https://commons.wikimedia.org/wiki/File:Entrance_of_Srisailam_temple.jpg) |
| `rameshwaram` | Ramanathaswamy Temple, Rameswaram | [Rameswaram Temple Corridor.jpg](https://commons.wikimedia.org/wiki/File:Rameswaram_Temple_Corridor.jpg) |
| `sabarimala` | Sabarimala Ayyappa Swamy Temple | [Idol of Lord Ayyappa in a Hall at Sabarimala.jpg](https://commons.wikimedia.org/wiki/File:Idol_of_Lord_Ayyappa_in_a_Hall_at_Sabarimala.jpg) |
| `shirdi` | Sai Baba Samadhi Mandir, Shirdi | [Samadhi Mandir of Shirdi Sai Baba.jpg](https://commons.wikimedia.org/wiki/File:Samadhi_Mandir_of_Shirdi_Sai_Baba.jpg) |
| `rameshwaram-corridor` | Rameswaram — additional corridor frame | [Ramanathaswamy temple corridor.JPG](https://commons.wikimedia.org/wiki/File:Ramanathaswamy_temple_corridor.JPG) |
| `sabarimala-18-steps` | Sabarimala — the eighteen sacred steps | [18 steps at sabarimala.jpg](https://commons.wikimedia.org/wiki/File:18_steps_at_sabarimala.jpg) |

**Non-Commons exception — Sri Kanaka Mahalakshmi.** No suitable freely licensed photograph of this temple could be found on Wikimedia Commons, so one image from the temple's own public website gallery (`https://skmlt.in/1.png`, the decorated deity darshan) is used. It is **not** under a Wikimedia Commons licence; rights remain with Sri Kanaka Mahalakshmi Ammavari Devasthanam. It is used here as an interim, clearly disclosed source — confirm reuse permission with the temple (or replace it with an openly licensed photograph) before public launch. This is itemised in `src/data/credits.js` (custom `sourceUrl`) and on `/photo-credits`.

**Commons licence note.** Wikimedia Commons files are free-licence images, but the licence varies per file (for example CC BY-SA 3.0/4.0, CC BY or CC0) and several require author attribution. This build **links** each file page rather than asserting a specific licence or author in the interface; fetch the licence and author for every file and record them before launch. Keep the Commons links intact — CC BY / CC BY-SA files require attribution and a link to the licence.

---

**Licence note.** Wikimedia Commons files are free-licence images, but the licence varies per file (for example CC BY-SA, CC BY or public domain) and several require author attribution. This build **links** each file page rather than asserting a specific licence or author; fetch the licence and author for every file and add them to the table (and to `src/data/credits.js`) before launch. Keep the Commons links intact — CC BY / CC BY-SA files require attribution and a link to the licence.

---

## 4. Maps & cartography

| Asset | Source | Licence / notes |
| --- | --- | --- |
| India locator base map (`public/images/maps/india-location-map.svg`) | [India location map.svg](https://commons.wikimedia.org/wiki/File:India_location_map.svg) by Uwe Dedering | CC BY-SA 3.0. Recoloured to the SVDT palette for this site; geography unchanged. |
| Kashi Yatra route lines, leg views, leader lines | Original work in [`src/lib/map.js`](src/lib/map.js) and [`src/components/KashiMap.jsx`](src/components/KashiMap.jsx) | Projection bounds N 37.5°, S 5.0°, W 67.0°, E 99.0°; viewBox `0 0 1500 1614.844`. Route lines join true coordinates and are **indicative, not to scale**. |
| Contact map embed | Google Maps embed query for SVDT's listing coordinates | `https://www.google.com/maps?q=17.0088322,81.770846&z=16&output=embed`; place page `place_id:ChIJY3Lv6JulNzoR3kfb8th3CKE`. |

---

## 5. Typography & icons

| Resource | Source | Licence |
| --- | --- | --- |
| Cormorant Garamond (headings), Manrope (body) | Google Fonts | SIL Open Font License 1.1 |
| Lucide icons (`lucide-react`) | [lucide.dev](https://lucide.dev) | ISC |

---

## 6. Reviews & business listing data

- Star rating **5.0 / 5** from **26 reviews** on SVDT's Google Business Profile, accessed **December 2026**.
- Three 5-star review excerpts (dated 2026-03-03, 2026-03-03 and 2026-03-09 as shown on the listing) are quoted verbatim on the home page. Reviewer names were not captured in the retrieved listing data and are omitted.
- Ratings and reviews change over time — re-check them before launch and keep the "accessed December 2026" note honest.

---

## 7. What this site deliberately does **not** use

- No AI-generated or AI-edited imagery of temples, coaches, people or the SVDT logo.
- No CSS/SVG redraw of the SVDT logo, and no stretched or recoloured logo.
- No generic stock coaches — every vehicle and interior photo is from SVDT's own redBus gallery.
- No unrelated destination photos reused to fill a gap: every stop has its own photograph of that place.
- No fabricated prices, distances, durations, capacities, availability, business hours or reviews.
