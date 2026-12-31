# Sri Vijaya Durga Travels (SVDT) — Website

A premium, cinematic marketing site for **Sri Vijaya Durga Travels**, the pilgrimage, group-tour and coach-rental operator at Gokavaram Bus Stand, Rajamahendravaram, Andhra Pradesh — serving travellers since **1995**.

The site is a greenfield React single-page application. `zingbus.com` was used only as a structural reference for how a premium travel brand presents its fleet and routes; the design, copy and data are SVDT's own.

> **Enquiry-led, not a booking engine.** Every form composes a WhatsApp message to SVDT (`+91 70132 17789`). There is no backend, payment flow, inventory lookup or auto-booking, and the site never invents prices, availability, distances, durations, capacities or business hours.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 18, React Router 6, `lucide-react` icons |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 (custom maroon / gold / cream / ink palette, Cormorant Garamond + Manrope) |
| Images (build-time only) | `sharp` via `scripts/optimize-images.mjs` → WebP |
| Maps | Original inline SVG Kashi map on a recoloured Wikimedia India locator (no map tiles, no Leaflet) |

## Requirements

- Node.js **18+** (developed and tested on Node 22.21.1) and npm.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run optimize:images   # rebuild public/images from design-assets/source (optional)
```

- `.env.example` documents the only environment variable (`VITE_SITE_URL`); copy it to `.env` if you need to override the default. No `.env` file with real values is included, and no secrets belong in the project.
- The full architecture, data schemas, integrations and merge notes are in **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)**.

To point SEO tags at a different origin, set `VITE_SITE_URL` at build time:

```bash
VITE_SITE_URL="https://your-domain.example" npm run build
```

## Routes

| Path | Page | Purpose |
| --- | --- | --- |
| `/` | `pages/Home.jsx` | Cinematic hero with real SVDT coach + logo, services, featured pilgrimage tours, fleet highlights, Kashi spotlight, reviews, CTA |
| `/trip-configurator` | `pages/TripConfigurator.jsx` | 3-step enquiry builder (route → dates → requirements) with review summary and WhatsApp deep link |
| `/buses` | `pages/Buses.jsx` | Fleet catalogue of real SVDT coach/interior photos with honest "confirmed in your written quotation" specs |
| `/routes` | `pages/Routes.jsx` | The five signature journeys |
| `/routes/:slug` | `pages/TourDetail.jsx` | Tour overview, route map, stop-by-stop explorer, itinerary notes, configurator CTA |
| `/about` | `pages/About.jsx` | Legacy story, highlights, founder tribute |
| `/contact` | `pages/Contact.jsx` | Address, phones, WhatsApp, Google Maps, contact form (WhatsApp), directions |
| `/photo-credits` | `pages/PhotoCredits.jsx` | Public attribution list for every photo and map |
| `*` | `pages/NotFound.jsx` | Friendly 404 |

The five signature routes are exactly: **Srisailam Mallikarjuna Jyotirlinga**, **Sri Kashi Yatra** (22 stops, interactive map), **Rameswaram Ramanathaswamy**, **Sabarimala Ayyappa Swamy**, and **Shirdi Sai Baba Darshan**.

## Project structure

```text
svdt-website/
├─ index.html                  # base meta, fonts, TravelAgency JSON-LD (static)
├─ public/images/
│  ├─ brand/                   # official 2026 SVDT logo + favicon
│  ├─ fleet/                   # 5 real SVDT coach/interior WebPs
│  ├─ destinations/            # 29 unique destination photos (27 records + 2 route gallery frames)
│  └─ maps/india-location-map.svg
├─ design-assets/source/       # original source photos (bus, brand, destinations, map) + SVDT flyer
├─ scripts/optimize-images.mjs # sharp pipeline: crops, resizes, WebP
├─ src/
│  ├─ data/                    # structured, human-editable content
│  │  ├─ business.js           # identity, address, phones, geo, rating, services, reviews
│  │  ├─ destinations.js       # 27 destination records: coordinates, photo, copy
│  │  ├─ tours.js              # 5 tours, Kashi legs, ordered stops + roles
│  │  ├─ fleet.js              # fleet records (observed-only specs)
│  │  └─ credits.js            # asset attribution
│  ├─ lib/
│  │  ├─ map.js                # projection, view fitting/clamping, constants
│  │  ├─ seo.js                # per-route title, description, canonical, Open Graph
│  │  ├─ wa.js                 # WhatsApp deep-link helpers
│  │  └─ useElementWidth.js
│  ├─ components/              # Header, Footer, MobileActionBar, KashiMap, RouteMap, TourExplorer, cards, …
│  └─ pages/                   # one file per route
├─ docs/DATA_PROVENANCE.md     # where every fact and number comes from
├─ CREDITS.md                  # image, map, font and review attribution
├─ PROJECT_STRUCTURE.md        # architecture, schemas, integrations and merge notes
├─ .env.example                # documented environment variables (no secrets)
└─ README.md
```

## Editing content

- **Business details** (address, phones, WhatsApp number, coordinates, Google Maps links, rating) live in `src/data/business.js`. Business hours are deliberately `hours: null` — the listing does not publish verified hours, so the site says *"call/WhatsApp to confirm"*.
- **Tours and stops** live in `src/data/tours.js`. Stops reference destination ids only; each stop has a `role` (`start`, `outbound`, `intermediate`, `darshan`, `final`, `return`) that drives marker colour, legend and view presets.
- **Destinations** live in `src/data/destinations.js` — one record per place with `lat`, `lng`, one unique image, alt text and copy.
- **Fleet** lives in `src/data/fleet.js`. Records describe only what is visible in the real photo or stated on SVDT's public redBus profile; capacity and amenities read *"Confirmed in your written quotation"*.
- **Attribution** lives in `src/data/credits.js` (and is rendered at `/photo-credits`).

Base SEO tags and the `TravelAgency` JSON-LD block are static in `index.html`; per-route titles, descriptions, canonicals and Open Graph tags are applied at runtime by `src/lib/seo.js`.

## The Kashi Yatra map

`src/components/KashiMap.jsx` renders the 22-stop circuit as an inline SVG on the India locator:

- **True geography** — 22 coordinates projected with a bounding-box projection (`N 37.5°, S 5.0°, W 67.0°, E 99.0°`). Route polylines join true projected points; the map is labelled indicative and not to scale.
- **Stop order from the SVDT flyer** — 22 stops, from Annavaram (01) along the east coast and Odisha to Puri and Sakshi Gopal (10), then Dakshineswar, Kalighat, Gaya, Bodh Gaya, Kashi and Ayodhya (11–16), and home through Prayagraj, Visakhapatnam and Rajamahendravaram (17–22).
- **Four presets** — All India, Outbound (stops 01–10), Darshan (11–16) and Return (17–22), each using a fitted view of its leg, plus zoom controls that focus on the selected stop.
- **Solid outbound / dashed return** — the outbound polyline runs 1 → 16; the dashed return runs 16 → 22. Crowded markers are seeded and de-overlapped in screen space, with dashed leader lines back to their true locations.
- **Labels** — from 600 px card width all labels in the current view are shown; below 600 px only the selected stop's label is shown, placed around its selection ring by a collision-aware routine that avoids markers, the zoom controls and card edges, shrinking from 13 px down to 10 px only when needed.
- **Accessibility** — every marker is a focusable `role="button"` with `aria-label` (`Stop n: name`) and `aria-pressed`; Enter/Space select; the zoom controls and presets are real buttons with pressed state; a screen-reader summary describes the current view and selection.

Other four tours use `src/components/RouteMap.jsx`, which draws their simple stop sequences on the same locator.

## Forms & WhatsApp

- **Trip Configurator** — step 1 (starting location, destination, purpose), step 2 (travel date, optional return date, passengers, days, bus preference), step 3 (requirements, name, review summary). The final action is an `<a>` to `https://wa.me/917013217789?text=…` containing every detail, plus an explicit note that an enquiry does not confirm a booking.
- The **Contact** page form composes a WhatsApp message the same way; the **Buses** page and all other enquiry buttons are prefilled WhatsApp links.
- No data is sent to or stored on any server. Validation is client-side only.
- Defaults: starting location *Rajamahendravaram, Andhra Pradesh*; the destination starts blank unless the page is opened with a `?tour=<slug>` prefill (the tour detail pages use this) or the visitor picks one of the signature-route chips. Days, dates and passenger counts are entered by the visitor — nothing is assumed.

## Images

All production images are pre-optimised files in `public/images/`. `scripts/optimize-images.mjs` reproduces them from `design-assets/source/` with `sharp` (crop crops out redBus interface chrome around the coach photos, then resizes and encodes WebP).

Fleet and logo assets are intentionally limited to genuine SVDT material: five real coach/interior photos from SVDT's public redBus gallery and the official 2026 SVDT logo (supplied by the business) with a favicon cropped from its crest. Destination photos come from Wikimedia Commons except one official Sri Kanaka Mahalakshmi temple-website image. See **[CREDITS.md](CREDITS.md)** for sources, rights notes and the known gaps (higher-resolution coach photos, per-file Wikimedia licence/author capture, Kanaka temple photo permission).

## Deployment

The build output is a static SPA in `dist/`.

1. `npm ci && npm run build` (optionally with `VITE_SITE_URL`).
2. Upload `dist/` to any static host / CDN.
3. Configure an **SPA fallback** so deep links (`/routes/kashi-yatra`, `/about`, …) serve `index.html` (Netlify `_redirects`, Vercel rewrites, nginx `try_files $uri /index.html`, Cloudflare Pages already does this).
4. `404.html` is not generated separately; the app renders `NotFound` for unknown paths.

> The production domain is **not yet confirmed**. `index.html` and the `VITE_SITE_URL` default use the placeholder `https://www.srivijayadurgatravels.com` in canonicals, JSON-LD and Open Graph URLs. Replace it with the live domain before launch (both in `index.html` and via `VITE_SITE_URL`).

## Quality checks performed

- `npm run build` succeeds; bundle ≈ 392 kB JS (~113 kB gzip) and ≈ 60 kB CSS (~11 kB gzip).
- Headless Chromium checks at **1440 × 900** across all pages: navigation, configurator validation/prefill/summary/WhatsApp link, Kashi map interactions (All India / Outbound / Darshan / Return presets, marker/list selection, all 22 destination images), Srisailam map, contact form, About copy, per-route titles/descriptions/canonicals, image loading and alt coverage. No console or page errors.
- Mobile checks at **390 × 844** (touch): burger menu, scroll lock, sticky Call / WhatsApp / Get Quote bar, horizontal-overflow audit on all 13 URLs, compact Kashi map tap interactions, logo fit, mobile configurator flow, full-page screenshots.
- Kashi map geometry audit across 4 viewport widths (320, 390, 768, 1440 px) × 4 presets (All India, Outbound, Darshan, Return): no label–marker, label–label or label–edge collisions; selected-ring clearance around neighbouring markers; leg presets draw only that leg's stops and route segment; no console errors.

These were ad-hoc verification scripts run during the build and are not committed to this repository.

## Known gaps & pre-launch checklist

- [ ] **Confirm the production domain** and update `index.html`, `public` sitemap/robots if added, and `VITE_SITE_URL`.
- [x] **Official 2026 SVDT logo** — supplied by the business (`logobus.jpeg`) and used as supplied (white margin trimmed only).
- [ ] **Swap in original high-resolution SVDT photos** for the five redBus gallery images and confirm reuse permission.
- [ ] **Verify Wikimedia Commons licence + author for every destination photo** and add those details to `CREDITS.md` / `src/data/credits.js`.
- [x] **Kashi 22-stop sequence** — follows SVDT's Telugu yatra flyer (`locations.jpeg`). Confirm the editorial identifications of flyer stops 17 “Allahabad” (Alopi Devi Mandir) and 19 “Prayag” (Mankameshwar Temple) with SVDT if the flyer is revised.
- [ ] **Confirm reuse permission for the Sri Kanaka Mahalakshmi temple photo** (`skmlt.in`) or replace it with an openly licensed photograph before launch.
- [ ] **Confirm business hours** with SVDT before publishing any; the site currently says call/WhatsApp to confirm.
- [ ] **Re-check the Google rating/reviews** (5.0 from 26 reviews, accessed December 2026) and replace or refresh the three quoted excerpts if needed.
- [ ] **Consider pre-rendering / SSR** if organic SEO for individual routes is a priority: titles/descriptions are applied client-side, while base meta and `TravelAgency` JSON-LD are present in the served HTML.
- [ ] **Add a sitemap.xml / robots.txt** and real Open Graph images (`og:image` currently points to the hero coach photo).

## Provenance

Exact sources for every fact, coordinate, quote and number are recorded in **[docs/DATA_PROVENANCE.md](docs/DATA_PROVENANCE.md)**. Asset credits are in **[CREDITS.md](CREDITS.md)**.
