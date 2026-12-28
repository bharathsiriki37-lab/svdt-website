# Credits & Asset Sources

This site is built around **real SVDT photographs** and openly licensed destination photography. Nothing here is AI-generated, no logo has been redrawn or stretched, and no stock coach or unrelated temple image is used.
The same attribution list is published in-product at [`/photo-credits`](src/pages/PhotoCredits.jsx) and the structured data lives in [`src/data/credits.js`](src/data/credits.js).

> **Before a public launch:** verify the licence and author of every Wikimedia Commons file listed below, confirm reuse permission for the redBus gallery photos with SVDT / redBus, and replace the archived logo with the current official artwork.

---

## 1. Brand assets — SVDT logo & favicon

| Asset | File used | Source | Notes |
| --- | --- | --- | --- |
| SVDT logo | `public/images/brand/svdt-logo.png` (source: `design-assets/source/brand/svdt-logo.png`) | [logo.png](https://gst-contracts.s3.amazonaws.com/uploads/bcc/cms/asset/avatar/7881/logo.png) via the [archived official website](http://web.archive.org/web/20230223131316/http://www.srivijaydurgatravels.com/) (snapshot 23 Feb 2023) | Operator-published logo from SVDT's earlier official website (365 × 88 px). Displayed on a light plate, never recoloured, redrawn, stretched or AI-generated. |
| Favicon | `public/images/brand/favicon.png` (source: `design-assets/source/brand/svdt-favicon.png`) | [fav-icon.png](https://gst-contracts.s3.amazonaws.com/uploads/bcc/cms/asset/avatar/7924/fav-icon.png) via the same archived snapshot | Operator-published favicon from the earlier site. |

**Known gap.** The brief asked for the *official* SVDT logo and a white / maroon / grey-wave bus photo set. The current official logo file was not available when this site was built; the archived operator logo above is a faithful stand-in until SVDT supplies current artwork. Swap in the new file at the same path (keep the aspect ratio) and no code changes are needed.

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

## 3. Destination & route photographs — Wikimedia Commons

Each destination record owns **one unique photograph** of that place; no image is reused for a different destination. The two additional files are route gallery frames (Rameswaram corridor, Sabarimala steps). Every file links to its Commons page here and on the site's `/photo-credits` page.

| Destination record | Used for | Wikimedia Commons file |
| --- | --- | --- |
| `rajamahendravaram` | Rajamahendravaram (start) | [Sunset at Godavri.JPG](https://commons.wikimedia.org/wiki/File:Sunset_at_Godavri.JPG) |
| `vijayawada` | Kanaka Durga Temple, Vijayawada | [Kanakadurga Temple gopuram.jpg](https://commons.wikimedia.org/wiki/File:Kanakadurga_Temple_gopuram.jpg) |
| `yadadri` | Yadadri Lakshmi Narasimha Swamy Temple | [Yadadri Temple on the hilltop.jpg](https://commons.wikimedia.org/wiki/File:Yadadri_Temple_on_the_hilltop.jpg) |
| `koradi` | Shri Mahalaxmi Jagdamba Temple, Koradi | [SHREE MAHALAXMI JAGDAMBA KORADI.jpg](https://commons.wikimedia.org/wiki/File:SHREE_MAHALAXMI_JAGDAMBA_KORADI.jpg) |
| `jabalpur` | Bhedaghat, Jabalpur | [Bhedaghat Jbp.jpg](https://commons.wikimedia.org/wiki/File:Bhedaghat_Jbp.jpg) |
| `chitrakoot` | Ramghat, Chitrakoot | [Mandakini river in chitrkoot.jpg](https://commons.wikimedia.org/wiki/File:Mandakini_river_in_chitrkoot.jpg) |
| `prayagraj` | Triveni Sangam, Prayagraj | [NorthIndiaCircuit 250.jpg](https://commons.wikimedia.org/wiki/File:NorthIndiaCircuit_250.jpg) |
| `ayodhya` | Shri Ram Janmabhoomi Mandir, Ayodhya | [Shri Ram Janambhoomi Mandir, Ayodhya Dham.jpg](https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg) |
| `annapurna` | Annapurna Devi Mandir, Varanasi | [Varanasi 110n Annapurna Darbar (34650466720).jpg](https://commons.wikimedia.org/wiki/File:Varanasi_110n_Annapurna_Darbar_(34650466720).jpg) |
| `vishalakshi` | Vishalakshi Temple, Varanasi | [காசி விசாலாட்சி கோயில்.jpg](https://commons.wikimedia.org/wiki/File:%E0%AE%95%E0%AE%BE%E0%AE%9A%E0%AE%BF_%E0%AE%B5%E0%AE%BF%E0%AE%9A%E0%AE%BE%E0%AE%B2%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9A%E0%AE%BF_%E0%AE%95%E0%AF%8B%E0%AE%AF%E0%AE%BF%E0%AE%B2%E0%AF%8D.jpg) |
| `kaalBhairav` | Kaal Bhairav Mandir, Varanasi | [The Vice President of Bharat, Shri C. P. Radhakrishnan and the Chief Minister of Uttar Pradesh, Shri Yogi Adityanath offer prayers at Shri Kaal Bhairav Temple in Varanasi.jpg](https://commons.wikimedia.org/wiki/File:The_Vice_President_of_Bharat%2C_Shri_C._P._Radhakrishnan_and_the_Chief_Minister_of_Uttar_Pradesh%2C_Shri_Yogi_Adityanath_offer_prayers_at_Shri_Kaal_Bhairav_Temple_in_Varanasi.jpg) |
| `sankatMochan` | Sankat Mochan Hanuman Temple, Varanasi | [Sankat Mochan temple entrance, Varanasi - IRCTC 2017 (1).jpg](https://commons.wikimedia.org/wiki/File:Sankat_Mochan_temple_entrance%2C_Varanasi_-_IRCTC_2017_(1).jpg) |
| `durgaKund` | Durga Kund (Durga Mandir), Varanasi | [Durga Temple gate.JPG](https://commons.wikimedia.org/wiki/File:Durga_Temple_gate.JPG) |
| `tulsiManas` | Tulsi Manas Mandir, Varanasi | [Manas Mandir.jpg](https://commons.wikimedia.org/wiki/File:Manas_Mandir.jpg) |
| `newVishwanath` | New Vishwanath Temple, BHU | [New Vishwanath Temple at BHU.jpg](https://commons.wikimedia.org/wiki/File:New_Vishwanath_Temple_at_BHU.jpg) |
| `dashashwamedh` | Dashashwamedh Ghat, Varanasi | [Dasaswamedh ghat-varanasi_india-andres_larin.jpg](https://commons.wikimedia.org/wiki/File:Dasaswamedh_ghat-varanasi_india-andres_larin.jpg) |
| `manikarnika` | Manikarnika Ghat, Varanasi | [Manikarnika Ghat, Varanasi, Uttar Pradesh, India (2011) 5.jpg](https://commons.wikimedia.org/wiki/File:Manikarnika_Ghat%2C_Varanasi%2C_Uttar_Pradesh%2C_India_(2011)_5.jpg) |
| `kashiVishwanath` | Kashi Vishwanath Temple, Varanasi | [Kashi Vishwanath Temple in 2025.jpg](https://commons.wikimedia.org/wiki/File:Kashi_Vishwanath_Temple_in_2025.jpg) |
| `sarnath` | Sarnath — Dhamek Stupa & ruins | [Ancient Buddhist monasteries near Dhamekh Stupa Monument Site, Sarnath.jpg](https://commons.wikimedia.org/wiki/File:Ancient_Buddhist_monasteries_near_Dhamekh_Stupa_Monument_Site%2C_Sarnath.jpg) |
| `gaya` | Vishnupad Temple, Gaya | [Vishnupad Temple,Updated.jpg](https://commons.wikimedia.org/wiki/File:Vishnupad_Temple%2CUpdated.jpg) |
| `bodhgaya` | Mahabodhi Temple, Bodh Gaya | [Mahabodhitemple.jpg](https://commons.wikimedia.org/wiki/File:Mahabodhitemple.jpg) |
| `bhadrachalam` | Sita Ramachandraswamy Temple, Bhadrachalam | [Sri sita rama temple bhadrachalam temple view.jpg](https://commons.wikimedia.org/wiki/File:Sri_sita_rama_temple_bhadrachalam_temple_view.jpg) |
| `srisailam` | Mallikarjuna Temple, Srisailam | [Entrance of Srisailam temple.jpg](https://commons.wikimedia.org/wiki/File:Entrance_of_Srisailam_temple.jpg) |
| `rameshwaram` | Ramanathaswamy Temple, Rameswaram | [Rameswaram Temple Corridor.jpg](https://commons.wikimedia.org/wiki/File:Rameswaram_Temple_Corridor.jpg) |
| `sabarimala` | Sabarimala Ayyappa Swamy Temple | [Idol of Lord Ayyappa in a Hall at Sabarimala.jpg](https://commons.wikimedia.org/wiki/File:Idol_of_Lord_Ayyappa_in_a_Hall_at_Sabarimala.jpg) |
| `shirdi` | Sai Baba Samadhi Mandir, Shirdi | [Samadhi Mandir of Shirdi Sai Baba.jpg](https://commons.wikimedia.org/wiki/File:Samadhi_Mandir_of_Shirdi_Sai_Baba.jpg) |
| `rameshwaram-corridor` | Rameswaram — additional corridor frame | [Ramanathaswamy temple corridor.JPG](https://commons.wikimedia.org/wiki/File:Ramanathaswamy_temple_corridor.JPG) |
| `sabarimala-18-steps` | Sabarimala — the eighteen sacred steps | [18 steps at sabarimala.jpg](https://commons.wikimedia.org/wiki/File:18_steps_at_sabarimala.jpg) |

**Licence note.** Wikimedia Commons files are free-licence images, but the licence varies per file (for example CC BY-SA, CC BY or public domain) and several require author attribution. This build **links** each file page rather than asserting a specific licence or author; fetch the licence and author for every file and add them to the table (and to `src/data/credits.js`) before launch. Keep the Commons links intact — CC BY / CC BY-SA files require attribution and a link to the licence.

---

## 4. Maps & cartography

| Asset | Source | Licence / notes |
| --- | --- | --- |
| India locator base map (`public/images/maps/india-location-map.svg`) | [India location map.svg](https://commons.wikimedia.org/wiki/File:India_location_map.svg) by Uwe Dedering | CC BY-SA 3.0. Recoloured to the SVDT palette for this site; geography unchanged. |
| Kashi Yatra route lines, fan layout, leader lines | Original work in [`src/lib/map.js`](src/lib/map.js) and [`src/components/KashiMap.jsx`](src/components/KashiMap.jsx) | Projection bounds N 37.5°, S 5.0°, W 67.0°, E 99.0°; viewBox `0 0 1500 1614.844`. Route lines join true coordinates and are **indicative, not to scale**. |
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
