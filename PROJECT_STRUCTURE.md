# Project Structure & Architecture — SVDT Website

> **Sri Vijaya Durga Travels (SVDT)** — premium, cinematic marketing website for the pilgrimage, group-tour and coach-rental operator at Gokavaram Bus Stand, Rajamahendravaram, Andhra Pradesh (established 1995).
>
> This document explains the folder layout, technologies, pages, UI components, data model, external integrations, configuration and runtime behaviour so the project can be migrated, merged or extended safely.

---

## 1. At a glance

| Item | Value |
| --- | --- |
| Project name | `svdt-website` (v1.0.0, private) |
| Type | Frontend-only single-page application (SPA) |
| Framework | React 18 + Vite 5 |
| Routing | React Router 6 (`BrowserRouter`, client-side) |
| Styling | Tailwind CSS 3 + small custom utility layer in `src/index.css` |
| Icons | `lucide-react` + one custom inline WhatsApp SVG (`src/components/Icons.jsx`) |
| Fonts | Cormorant Garamond (serif headings) + Manrope (sans body), loaded from Google Fonts in `index.html` |
| Backend | **None** — no server, database, ORM, migrations or API keys |
| Forms | Compose prefilled WhatsApp deep links (`https://wa.me/917013217789`) |
| Maps | Original inline-SVG Kashi Yatra map + simple SVG route maps on a local India locator; Contact page uses a Google Maps embed |
| Images | 29 destination WebPs, 5 fleet WebPs, official 2026 SVDT logo + favicon, 1 India locator SVG; raw sources in `design-assets/source/` |
| Language / locale | `en-IN` (`<html lang="en-IN">`) |
| Module system | ES modules (`"type": "module"`) |
| Node requirement | Node.js 18+ (built and tested on Node 22.21.1) |

**No secret material exists in this repository.** There are no `.env` files, API keys, tokens, passwords or private credentials. The only environment variable is the public build-time `VITE_SITE_URL` (see §10).

---

## 2. Folder structure

```text
svdt-website/
├─ .env.example                  # Documented environment variables (only VITE_SITE_URL)
├─ .gitignore                    # Ignores node_modules, dist, .env*, local logs, etc.
├─ README.md                     # Install / run / deploy instructions and pre-launch checklist
├─ PROJECT_STRUCTURE.md          # This architecture document
├─ CREDITS.md                    # Image, map, font and review attribution + licence notes
├─ docs/
│  └─ DATA_PROVENANCE.md         # Source for every fact, coordinate, quote and number
├─ index.html                    # HTML shell: base meta, fonts, static TravelAgency JSON-LD, preloads
├─ package.json                  # Scripts + dependencies
├─ package-lock.json             # Exact locked dependency tree (npm ci compatible)
├─ vite.config.js                # Vite + React plugin, dev/preview hosts & ports, build target
├─ postcss.config.js             # Tailwind + Autoprefixer PostCSS plugins
├─ tailwind.config.js            # Design tokens: colours, fonts, shadows, animations, keyframes
├─ scripts/
│  └─ optimize-images.mjs        # Reproducible sharp pipeline: crops sources → WebPs in public/images
├─ design-assets/
│  └─ source/                    # Original source media (not served directly)
│     ├─ brand/                  # 2026 official logo source (svdt-logo-2026.jpeg)
│     ├─ bus/                    # 5 redBus gallery coach/interior photos (raw WebPs)
│     ├─ destinations/           # 29 destination JPG sources (Commons + one temple site)
│     ├─ reference/              # SVDT Kashi Yatra flyer (locations.jpeg)
│     └─ india-location-map-original.svg
├─ public/                       # Served verbatim at site root
│  └─ images/
│     ├─ brand/                  # svdt-logo.png, favicon.png
│     ├─ fleet/                  # 5 cropped/resized coach WebPs
│     ├─ destinations/           # 29 unique destination WebPs
│     └─ maps/                   # india-location-map.svg (recoloured for the site palette)
└─ src/
   ├─ main.jsx                   # React entry: mounts <App /> in StrictMode, imports index.css
   ├─ App.jsx                    # BrowserRouter, ScrollManager, skip link, Header/Footer, all <Route>s
   ├─ index.css                  # Tailwind layers, design tokens, base styles, reusable component classes
   ├─ data/                      # Single source of truth for all content (plain JS modules)
   │  ├─ business.js             # Identity, address, phones, geo, rating/reviews, services, hours (null)
   │  ├─ destinations.js         # 27 destination records (coordinates, photo, alt, copy)
   │  ├─ tours.js                # 5 tours, ordered stops + roles, Kashi legs, optional galleries
   │  ├─ fleet.js                # 5 fleet records (observed-only specs)
   │  └─ credits.js              # Attribution links for every photo/map asset
   ├─ lib/
   │  ├─ map.js                  # India-map projection, view fitting/clamping, overview frame
   │  ├─ seo.js                  # useSeo(): per-route title/description/canonical/OG/JSON-LD
   │  ├─ useElementWidth.js      # ResizeObserver hook used for responsive map layouts
   │  └─ wa.js                   # WhatsApp/tel deep-link builders, date helpers
   ├─ components/                # Reusable UI and map components (see §5)
   └─ pages/                     # One component per route (see §4)
```

Generated folders **not** part of source control: `node_modules/` (dependencies) and `dist/` (production build output, recreated by `npm run build`).

---

## 3. How the project works

### 3.1 Boot sequence

1. `index.html` loads fonts, base meta tags, a static `TravelAgency` JSON-LD block and `/src/main.jsx`.
2. `src/main.jsx` imports `src/index.css` and mounts `<App />` on `#root` inside `React.StrictMode`.
3. `src/App.jsx` wraps everything in `<BrowserRouter>`:
   - `ScrollManager` scrolls to the hash target when a URL has `#anchor`, otherwise scrolls to the top on path/search changes.
   - A “Skip to main content” link, `<Header />`, `<main id="main-content">` with `<Routes>`, `<Footer />` and `<MobileActionBar />` (sticky on small screens) are rendered.
4. Each page calls `useSeo({ title, description, path, image?, jsonLd? })` on mount to set `document.title`, description, canonical, Open Graph/Twitter tags and optional page-level JSON-LD.

### 3.2 Content & data flow

- All copy and structured data live in `src/data/*.js`; pages and components read from those modules. There is no CMS, fetch call or server state.
- A **destination** (`destinations.js`) is a place with an id, name, coordinates, one photograph and descriptive copy.
- A **tour** (`tours.js`) references destinations by id and adds a `role` to each stop (`start`, `outbound`, `intermediate`, `darshan`, `final`, `return`). Route lines, marker colours, legends, presets and the stop list all derive from those roles.
- Fleet records (`fleet.js`) describe only what is visible in a real photo or stated on the operator's public redBus profile.
- `credits.js` maps each destination/fleet/brand asset to its source and is rendered publicly at `/photo-credits`.

### 3.3 State & interactivity

- **Local React state only** (`useState` / `useMemo` / refs):
  - `TripConfigurator`: 3-step wizard, validation errors, prefilled signature-route selection, review summary, copy-to-clipboard state.
  - `Contact`: validated enquiry form that opens WhatsApp with the composed message.
  - `TourExplorer`: selected stop index, prev/next navigation, auto-scroll to the detail panel on viewports `< 1024px`.
  - `KashiMap`: selected stop, view preset (`All India`, `Outbound`, `Darshan`, `Return`, `custom`), pan/zoom view rectangle, measured element width, responsive label mode, collision-aware label placement.
  - `Header`: mobile menu open/close with body scroll lock and Escape handling.
- No global state library, no cookies, no `localStorage`, no analytics or tracking scripts.

### 3.4 Styling system

- `tailwind.config.js` defines the brand palette (`ink`, `maroon`, `gold`, `cream`, `teal`), font families (`serif` = Cormorant Garamond, `sans` = Manrope), custom shadows, gradients, animations/keyframes and container padding.
- `src/index.css` holds:
  - Tailwind `@base`, `@components`, `@utilities` layers.
  - Base typography, selection, focus and reduced-motion rules.
  - Reusable component classes such as `.container-svdt`, `.eyebrow`, `.btn-*`, `.btn-whatsapp`, `.card`, glass/panel helpers, gradient backgrounds (`.bg-maroon-depth`, `.bg-gold-sheen`, …), blueprint grid/watermark overlays and reveal animations.
- `postcss.config.js` runs Tailwind and Autoprefixer.
- Dark/light contrast comes from alternating `cream` / `ink` / `maroon` sections rather than a theme toggle.

### 3.5 Image pipeline

- `scripts/optimize-images.mjs` uses `sharp` to:
  - crop each redBus coach gallery photo to remove interface chrome,
  - resize covers/thumbnails and re-encode as WebP into `public/images/fleet/` and `public/images/destinations/`,
  - write the brand logo/favicon and the recoloured India locator SVG into `public/images/`.
- Sources live in `design-assets/source/`; run `npm run optimize:images` to regenerate `public/images/` (optional — pre-built images are committed).
- Pages reference images by absolute public path (`/images/...`) with explicit `alt` text, `loading="lazy"` (except the hero image) and fixed aspect containers to avoid layout shift.

### 3.6 WhatsApp enquiry flow

- `src/lib/wa.js` exports `WHATSAPP_NUMBER = '917013217789'`, `waLink(message)` → `https://wa.me/917013217789?text=<encoded>`, plus `telLink`, message builders and date helpers.
- The configurator, contact form, fleet cards, CTA sections and mobile action bar build plain-text messages from user input and open WhatsApp in a new tab or as an anchor href.
- Nothing is posted to a server; an enquiry never confirms a booking, and the UI says so explicitly.

### 3.7 SEO

- Static base tags + `TravelAgency` JSON-LD (with `PostalAddress`, `GeoCoordinates`, `ContactPoint`s, `founder`, `aggregateRating`, `hasMap`, `sameAs`, `knowsAbout`) live in `index.html`.
- `src/lib/seo.js` updates per-route `<title>`, meta description, canonical link, Open Graph (`og:title`, `og:description`, `og:url`, `og:image`) and Twitter tags, plus optional JSON-LD (`useSeo`).
- `SITE_URL` comes from `VITE_SITE_URL` with a placeholder default (see §10).
- Because this is a client-rendered SPA, meta tags are applied after JS loads; pre-rendering/SSR is listed as an optional improvement in `README.md`.

---

## 4. Routing, pages & features

Routes are declared in `src/App.jsx`:

| Path | Page component | Key features |
| --- | --- | --- |
| `/` | `pages/Home.jsx` | Cinematic hero with real SVDT coach and logo, primary WhatsApp CTA, intro, services, featured pilgrimage tours, fleet highlights, Kashi Yatra spotlight, verified Google rating and testimonial excerpts, closing CTA |
| `/trip-configurator` | `pages/TripConfigurator.jsx` | 3-step enquiry builder: journey (start, destination, purpose), dates & group (travel date, optional return, passengers, days, bus preference), review & send (requirements, name, live summary, WhatsApp deep link with every detail, copy summary); validation and `?tour=<slug>&purpose=<value>` prefill |
| `/buses` | `pages/Buses.jsx` | Fleet catalogue with 5 real SVDT coach/interior photos, observed-only details, “confirmed in your written quotation” specs, per-coach WhatsApp enquiry, honesty note |
| `/routes` | `pages/Routes.jsx` | Overview of the five signature journeys with cards, Kashi spotlight and CTAs |
| `/routes/:slug` | `pages/TourDetail.jsx` | Tour hero, overview, highlights, interactive explorer (Kashi map or simple route map), itinerary/planning notes, gallery (where present), configurator/WhatsApp CTAs; unknown slugs render a friendly not-found state |
| `/about` | `pages/About.jsx` | “OUR LEGACY • OUR JOURNEY”, “A Legacy of Journeys. A Commitment to Trust.”, story from 1995, highlights (Luxury 2+2 Coaches, Safe & On-Time, Experienced Drivers, 24×7 Support), founder tribute to Adiredy Satyanarayana Guruswamy, CTA |
| `/contact` | `pages/Contact.jsx` | Office address card, phone/WhatsApp cards, “Office hours: call or WhatsApp to confirm”, validated enquiry form → WhatsApp, Google Maps embed, directions and Google listing links |
| `/photo-credits` | `pages/PhotoCredits.jsx` | Public attribution for brand, fleet, destination photos and maps, plus honest-limits note |
| `*` | `pages/NotFound.jsx` | 404 page with navigation back to home / routes / contact |

Shared on every page: `Header` (desktop/tablet nav, phone + WhatsApp CTAs, accessible mobile menu), `Footer` (navigation, contact summary, service links, legal/credits link) and `MobileActionBar` (fixed Call / WhatsApp / Get Quote bar on mobile).

---

## 5. Reusable UI components (`src/components/`)

| Component | Responsibility |
| --- | --- |
| `Header.jsx` | Sticky translucent header with logo plate, navigation links, phone/WhatsApp CTAs, mobile hamburger menu (`nav[aria-label="Mobile"]`), scroll lock, Escape-to-close |
| `Footer.jsx` | Site footer: brand blurb, quick links, services, contact details, photo credits link |
| `MobileActionBar.jsx` | Fixed bottom bar on small screens with Call, WhatsApp and Get Quote actions (`data-testid="mobile-action-bar"`) |
| `Logo.jsx` | Renders the official 2026 SVDT logo PNG on a white plate without recolouring, redrawing or stretching |
| `Icons.jsx` | Shared inline SVG icons: `WhatsAppIcon`, `StarIcon`, `QuoteMark`, `CoachBlueprint` |
| `PageHero.jsx` | Reusable inner-page hero with eyebrow, serif heading, description and optional actions/background treatment |
| `SectionHeading.jsx` | Consistent eyebrow + serif heading + supporting copy block |
| `Reveal.jsx` | IntersectionObserver-driven scroll-reveal wrapper (renders `reveal` / `is-visible` classes; CSS disables the motion under `prefers-reduced-motion`) |
| `StarRating.jsx` | Accessible star-rating display for Google review excerpts |
| `TourCard.jsx` | Tour preview card (image, name, theme, stop count, summary, link) |
| `CTASection.jsx` | Reusable dark/maroon call-to-action band with WhatsApp and configurator buttons |
| `TourExplorer.jsx` | Tour map + destination detail experience: hosts `KashiMap` or `RouteMap`, the 3-leg/stop-sequence button list, destination photo/details panel, prev/next controls and configurator CTA |
| `KashiMap.jsx` | The 22-stop Kashi Yatra interactive SVG map (see §7) |
| `RouteMap.jsx` | Lightweight interactive SVG map for the other four tours built with the same projection helpers |

Reusable CSS classes in `src/index.css` (buttons, cards, eyebrows, containers, gradients, glass panels, watermarks) are the styling counterpart to these components.

---

## 6. Data modules & schemas (`src/data/`)

Everything below is plain ES-module JavaScript (no database). Field names are the de-facto schema.

### 6.1 `business.js`

- **`business`** (`export const business`) — identity (`name`, `shortName`, `tagline`, `established: 1995`, `category`), nested `address` (lines, region, postal code, country, `full`), `geo` (lat/lng), `phonePrimary`, `phones[]` (primary Call/WhatsApp plus two alternate lines), `googleMaps` (`placeUrl`, `directionsUrl`, `embedUrl`), `rating` (`value: 5.0`, `count: 26`, `source`, `sourceUrl`, `accessed: 'December 2026'`), `founder` (name + role), and `hours: null` — no verified business hours, so the UI shows “call or WhatsApp to confirm”.
- **`services[]`** — five services (Pilgrimage Tours, Marriage Transportation, Group Tours, Luxury Bus Rentals, Customized Travel Packages) with `id`, `title`, `short`, `description`, `icon`, `href`, `linkLabel`.
- **`trustPoints[]`**, **`aboutHighlights[]`** — verified trust indicators and the four About highlights (Luxury 2+2 Coaches, Safe & On-Time, Experienced Drivers, 24×7 Support).
- **`testimonials[]`** — three verbatim 5-star Google review excerpts (`quote`, `rating`, `date` 2026-03-03 / 2026-03-09, `source`); reviewer names were not present in the retrieved listing data and are omitted.

### 6.2 `destinations.js`

- **`destinations`** — object keyed by destination id (plus `destinationList = Object.values(destinations)`). Each record has `id`, `name`, `shortName`, `place`, `lat`, `lng`, `image`, `imageAlt`, `creditId`, `description` and `experiences[]`.
- 27 records: the 22 Kashi-circuit stops (including Rajamahendravaram), en-route Vijayawada for the other four tours, plus Srisailam, Rameswaram, Sabarimala and Shirdi. Each owns one unique image.

### 6.3 `tours.js`

- `kashiStops` — ordered 22-stop Kashi circuit with destination id and role.
- `kashiLegs` — three legs (Outbound 01–10, Darshan 11–16, Return 17–22) mapping leg labels/ranges to stop roles.
- `tours` — exactly five tour records: `srisailam-mallikarjuna-jyotirlinga`, `kashi-yatra`, `rameshwaram-ramanathaswamy`, `sabarimala-ayyappa-swamy`, `shirdi-sai-baba-darshan`. Fields include `slug`, `name`, `shortName`, `cardTitle`, `eyebrow`, `location`, `theme`, `image`, `imageAlt`, `summary`, `overview[]`, `highlights[]`, `planningNotes[]`, `bestFor`, `start`, `primaryDestination`, `featured`, `stops[]` and optional `gallery[]` (Rameswaram corridor, Sabarimala eighteen steps — the two extra destination images).
- `roleLabels` — human-readable labels per stop role.
- `getStopDestination(stop)` — resolves a stop's `destination` id to its destination record.
- `tourBySlug` — lookup object keyed by tour slug.

### 6.4 `fleet.js`

- `fleet[]` — five records (`maroon-livery`, `classic-white-line`, `blue-wave`, `rose-seater`, `blue-curtain-sleeper`). Each has `id`, `name`, `tag`, `image`, `imageAlt`, `observed` (what the photo actually shows), `configuration`, `capacity` (*“Confirmed in your written quotation”*), `amenities` (*“Confirmed for the allocated vehicle before departure”*) and `chips[]` — no invented specs.
- `fleetPromises[]` — three outward promises: the photo is our real coach, the right coach for the group, and written confirmation of the allocated vehicle, layout, capacity and amenities before travel.

### 6.5 `credits.js`

- `busGallerySource` — title/URL of the redBus gallery.
- `destinationCredits` — keyed by credit id with `file`, `sourceUrl`, `usedFor` etc.; `destinationCreditList` — the same records as an array for tables.
- `brandCredits[]` — logo/favicon source records. Rendered publicly at `/photo-credits`.

---

## 7. Map engine

### 7.1 Shared helpers (`src/lib/map.js`)

- `MAP` projection bounds: north 37.5°, south 5.0°, west 67.0°, east 99.0°; viewBox `0 0 1500 1614.844` matching the India locator SVG.
- `project(lat, lng)` → SVG coordinates; `fitPoints(points, opts)` → view rectangle with aspect-ratio correction; `viewFromCenter`, `centerOf`, `clampView`; `ASPECT`, `MARKER_PX`.
- `OVERVIEW_VIEW` — all-India frame used as the starting view.

### 7.2 `KashiMap.jsx`

- Renders the 22-stop circuit on `public/images/maps/india-location-map.svg` using true projected coordinates; route polylines are explicitly “indicative and not to scale”.
- **Stop source:** the 22-stop order follows SVDT's 2026 Telugu yatra flyer (`design-assets/source/reference/locations.jpeg`), from Annavaram (01) to Rajamahendravaram (22).
- **Presets:** All India, Outbound (stops 01–10), Darshan (11–16), Return (17–22), plus zoom in/out/reset; each leg preset fits that leg's projected points. Zooming to a selection switches to a custom view; selecting an off-view stop switches to its matching leg view.
- **Routes:** solid outbound polyline 1 → 16; dashed return polyline 16 → 22; leaders join displaced markers back to their true coordinates.
- **De-overlap + labels:** screen-space seeds and relaxation separate crowded markers (including the Visakhapatnam, Prayagraj, Odisha and Kolkata clusters); labels are placed by a collision-aware pass that avoids markers, the selected ring, other labels, zoom controls and card edges, shrinking font size as a last resort. At card width ≥ 600 px all labels in view are shown; below 600 px only the selected label is shown.
- **Legend:** overlays the card at ≥ 768 px, otherwise renders as a dark strip below the map.
- **Accessibility:** each marker is a focusable `role="button"` with `aria-label` (`Stop n: name`) and `aria-pressed`; Enter/Space select; presets/zoom are real buttons; a visually hidden summary describes the current view and selection.
- Selected stop state is owned by `TourExplorer`; choosing an out-of-view stop from the stop list switches the preset to the leg that contains it.

### 7.3 `RouteMap.jsx`

- Draws the simple 3-stop sequences for Srisailam, Rameswaram, Sabarimala and Shirdi on the same locator using `fitPoints`, with selectable markers, route line and selected-stop focus. Used by `TourExplorer` for non-Kashi tours.

---

## 8. External integrations & APIs

There is **no backend, database, ORM, migration folder, serverless function or authenticated API** in this project. The complete list of external interactions is:

| Integration | Where | Mechanism | Credentials / keys |
| --- | --- | --- | --- |
| WhatsApp click-to-chat | Configurator, Contact, Buses, CTAs, MobileActionBar, tour pages | `https://wa.me/917013217789?text=…` deep links built in `src/lib/wa.js` and page components | None |
| Phone calls | Header, Contact, Footer, MobileActionBar | `tel:+91…` links | None |
| Google Maps (Contact) | `src/pages/Contact.jsx`, `src/data/business.js` | `<iframe>` embed `https://www.google.com/maps?q=17.0088322,81.770846&z=16&output=embed`; outbound links to the Google place page / directions | None (public embed URL) |
| Google Fonts | `index.html` | Stylesheet link for Cormorant Garamond + Manrope | None |
| Schema.org structured data | `index.html` (static `TravelAgency` JSON-LD) + `src/lib/seo.js` (optional per-page JSON-LD) | Inline JSON-LD script tags | None |
| redBus / Wikimedia / official temple site | Offline asset sourcing only | Real photos/logo were downloaded at build-authoring time and committed under `design-assets/source/` + `public/images/`; nothing is fetched at runtime | None |

Forms perform **client-side validation only**; no visitor data is transmitted to or stored by this application. WhatsApp opens in the visitor's own WhatsApp/app with a prefilled message.

---

## 9. Build & deployment configuration

- **`vite.config.js`**: React plugin; dev server `0.0.0.0:5173`; preview server `0.0.0.0:4173`; build target `es2020`; `cssCodeSplit: true`.
- **`package.json` scripts**:

  | Script | Action |
  | --- | --- |
  | `npm run dev` | Start Vite dev server (`http://localhost:5173`) |
  | `npm run build` | Production build to `dist/` |
  | `npm run preview` | Serve `dist/` locally (`http://localhost:4173`) |
  | `npm run optimize:images` | Regenerate `public/images/` from `design-assets/source/` with `sharp` |

- **Dependencies**: runtime — `react`, `react-dom`, `react-router-dom`, `lucide-react`; dev — `vite`, `@vitejs/plugin-react`, `tailwindcss`, `postcss`, `autoprefixer`, `sharp`. Exact versions are locked in `package-lock.json` (`npm ci` reproducible installs).
- **Output**: static SPA in `dist/` (`index.html` + hashed `assets/index-*.js`, `assets/index-*.css` + `images/`).
- **Hosting**: any static host/CDN. Configure an **SPA fallback** so deep links serve `index.html` (Netlify `_redirects` `/* /index.html 200`, Vercel rewrites, Cloudflare Pages default, nginx `try_files $uri /index.html`).
- **No Dockerfile, CI workflow, server or database migration is included** because none existed in this project.

---

## 10. Environment variables

See **`.env.example`** (safe to commit; contains no secrets). Copy it to `.env` or `.env.local` if you need to override defaults.

| Variable | Scope | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Build-time, **public** (inlined into the browser bundle) | `https://www.srivijayadurgatravels.com` (placeholder) | Base URL used by `src/lib/seo.js` for canonical links, Open Graph/Twitter URLs and optional JSON-LD. No trailing slash required. |

> Because Vite exposes every `VITE_*` variable to client code, never put secrets in a `VITE_*` variable. No secret values exist in this project today.
>
> Changing the domain also requires updating the static URLs in `index.html` (canonical, `og:url`, `og:image`, and the `TravelAgency` JSON-LD `@id`, `url`, `image`, `logo`).

---

## 11. Assets & attribution

- **Brand:** `public/images/brand/svdt-logo.png` + `favicon.png` — official 2026 SVDT logo supplied by the business (`logobus.jpeg`); only white margin trimmed and the crest cropped for the favicon. Never redrawn, recoloured or stretched.
- **Fleet:** 5 real SVDT coach/interior photos from the operator's public redBus gallery (cropped of interface chrome, output as WebP). The file `bus-front-white.webp` shows a dark coach with yellow line livery and is named “Midnight & Gold Line Coach”.
- **Destinations:** 29 unique WebPs (27 destination records + 2 route gallery frames). All but one come from Wikimedia Commons and link to their file pages; `kanaka-mahalakshmi.webp` comes from the official temple website (`skmlt.in`) and is flagged in `CREDITS.md`.
- **Map:** `public/images/maps/india-location-map.svg` recoloured from “India location map.svg” by Uwe Dedering (CC BY-SA 3.0).
- Full attribution, licence caveats and the list of known asset gaps are in **`CREDITS.md`** and rendered at `/photo-credits`. Data provenance for every number, quote and coordinate is in **`docs/DATA_PROVENANCE.md`**.

---

## 12. Merging this project with another website — practical notes

1. **Entry & routing:** this app mounts through `src/main.jsx` and owns the entire router in `src/App.jsx` (`BrowserRouter`). When merging into another React app, either keep this as the host router and re-export its pages, or extract the `<Routes>` and set a `basename` if the combined site lives under a sub-path. Update hard-coded root-relative image paths (`/images/...`) if you deploy under a sub-path (or set Vite `base`).
2. **Global CSS isolation:** `src/index.css` defines Tailwind base/component layers and brand-specific component classes (`.container-svdt`, `.btn-*`, `.card`, `.eyebrow`, `.bg-maroon-depth`, …), and `tailwind.config.js` extends colours (`maroon`, `gold`, `cream`, `teal`, `ink`), fonts and shadows. Merge those tokens/classes into the combined Tailwind config and watch for class-name collisions. Google Fonts are loaded globally in `index.html`.
3. **Data is isolated and portable:** all business/tour/destination/fleet/credit content lives in `src/data/*.js`. Merge or map these modules rather than copying markup.
4. **No backend to reconcile:** forms only build WhatsApp links (`src/lib/wa.js`). If the other project has a backend/CRM, wire its endpoints in `TripConfigurator.jsx` / `Contact.jsx` without removing the WhatsApp fallback.
5. **Maps:** `KashiMap.jsx` and `RouteMap.jsx` depend on `src/lib/map.js`, `public/images/maps/india-location-map.svg`, `useElementWidth.js` and the destination/tour data. Copy them together.
6. **Images & pipeline:** copy `public/images/` and (if you want to regenerate assets) `design-assets/source/` + `scripts/optimize-images.mjs`; keep `sharp` as a dev dependency.
7. **SEO:** transfer the base meta/JSON-LD from `index.html` and the `useSeo` hook (`src/lib/seo.js`), then set `VITE_SITE_URL` and static URLs to the final domain.
8. **Documents to carry over:** `README.md`, `PROJECT_STRUCTURE.md`, `CREDITS.md`, `docs/DATA_PROVENANCE.md`.

---

## 13. Known limitations & pre-launch checklist

- No backend, authentication, payment gateway, booking inventory, email service or database.
- Production domain is unconfirmed; `https://www.srivijayadurgatravels.com` is a placeholder used in `index.html` and as the `VITE_SITE_URL` default.
- Official 2026 logo supplied by SVDT is in use; redBus fleet photos are low-resolution/watermarked; Wikimedia licence/author metadata still needs per-file verification; the Kashi 22-stop sequence follows SVDT's flyer with the editorial identifications of stops 17 and 19 disclosed in `docs/DATA_PROVENANCE.md`; the Kanaka Mahalakshmi temple photo needs reuse permission or replacement; business hours are deliberately not published; Google rating/reviews should be re-checked before launch.
- No sitemap, `robots.txt`, prerendering/SSR or bespoke Open Graph image is included yet.

See `README.md` for the full checklist and `docs/DATA_PROVENANCE.md` for the source of every fact.
