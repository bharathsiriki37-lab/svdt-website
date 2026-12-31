import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bus,
  Check,
  Compass,
  HeartHandshake,
  Landmark,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import TourCard from '../components/TourCard'
import StarRating from '../components/StarRating'
import CTASection from '../components/CTASection'
import { CoachBlueprint, QuoteMark, WhatsAppIcon } from '../components/Icons'
import { business, services, testimonials, trustPoints } from '../data/business'
import { tours } from '../data/tours'
import { fleet, fleetPromises } from '../data/fleet'
import { defaultWaMessage, waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const serviceIcons = {
  temple: Landmark,
  heart: HeartHandshake,
  users: Users,
  bus: Bus,
  compass: Compass,
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: business.name,
  url: 'https://www.srivijayadurgatravels.com/',
  inLanguage: 'en-IN',
  publisher: { '@id': 'https://www.srivijayadurgatravels.com/#business' },
}

export default function Home() {
  useSeo({
    title: 'Sri Vijaya Durga Travels | Pilgrimage Tours & Coach Rentals in Rajamahendravaram',
    description:
      'Established 1995 in Rajamahendravaram, Sri Vijaya Durga Travels plans pilgrimage yatras to Kashi, Srisailam, Rameswaram, Sabarimala and Shirdi, plus marriage transportation, group tours and coach rentals. Plan on WhatsApp.',
    path: '/',
    jsonLd: homeJsonLd,
  })

  const kashi = tours.find((t) => t.featured)
  const otherTours = tours.filter((t) => !t.featured)
  const fleetPreview = [fleet[0], fleet[3], fleet[2]]

  return (
    <>
      {/* ————————————————— Hero ————————————————— */}
      <section className="relative isolate overflow-hidden bg-maroon-950 text-cream-50">
        <div className="absolute inset-0 -z-20 bg-maroon-depth" />
        <div className="pattern-jaali pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <CoachBlueprint className="pointer-events-none absolute -left-40 top-24 -z-10 w-[900px] max-w-none text-gold-200/[0.06]" />
        <div
          className="pointer-events-none absolute -right-40 top-0 -z-10 h-[640px] w-[640px] rounded-full bg-gold-500/[0.09] blur-3xl"
          aria-hidden="true"
        />

        <div className="container-svdt relative pb-16 pt-[104px] sm:pb-20 sm:pt-[128px] lg:pb-24 lg:pt-[152px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
            <div className="animate-rise">
              <p className="eyebrow eyebrow-light">Rajamahendravaram · Serving pilgrims since 1995</p>
              <h1 className="mt-6 text-balance text-[46px] font-medium leading-[0.95] tracking-[-0.02em] sm:text-[64px] lg:text-[76px] xl:text-[84px]">
                Journeys of faith,
                <span className="block italic text-gold-300">travelled with care.</span>
              </h1>
              <p className="mt-7 max-w-xl text-pretty text-[15px] leading-relaxed text-cream-100/75 sm:text-[17px]">
                From the Godavari to Kashi, Srisailam, Rameswaram and beyond — Sri Vijaya Durga
                Travels plans pilgrimages, weddings and group journeys with the calm of a family that
                has been on the road since 1995.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={waLink(defaultWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp btn-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Plan on WhatsApp
                </a>
                <Link to="/routes" className="btn-outline-light btn-lg">
                  Explore signature routes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream-100/70">
                <a
                  href={business.rating.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-200"
                >
                  <StarRating value={5} className="h-4 w-4" emptyClassName="text-white/20" />
                  <span className="font-bold text-cream-50">5.0</span>
                  <span>· 26 Google reviews</span>
                </a>
                <span className="hidden h-1 w-1 rounded-full bg-gold-400/60 sm:block" aria-hidden="true" />
                <a
                  href={`tel:${business.phonePrimary.tel}`}
                  className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-gold-200"
                >
                  <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  {business.phonePrimary.display}
                </a>
              </div>
            </div>

            {/* Real SVDT coach + logo framing */}
            <div className="relative animate-rise [animation-delay:180ms]">
              <div className="relative mx-auto max-w-[560px]">
                <div
                  className="absolute -inset-3 rounded-[34px] border border-gold-400/25 sm:-inset-4"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-950 shadow-deep">
                  <img
                    src="/images/fleet/bus-front-maroon.webp"
                    alt="Front of a maroon Sri Vijaya Durga Travels coach with SVDT windshield branding and floral decorations"
                    width="560"
                    height="368"
                    fetchpriority="high"
                    className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/11]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-ink-950/25" />

                  {/* Official logo plate over the photo */}
                  <div className="absolute left-4 top-4 rounded-2xl bg-white px-2 py-1.5 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.8)] ring-1 ring-black/5 sm:left-5 sm:top-5">
                    <img
                      src="/images/brand/svdt-logo.png"
                      alt="Sri Vijaya Durga Travels — official logo"
                      width="891"
                      height="752"
                      className="h-16 w-auto sm:h-20"
                    />
                  </div>

                  <div className="absolute inset-x-4 bottom-4 max-w-[62%] sm:inset-x-5 sm:bottom-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest2 text-gold-300">
                      Our own coach
                    </p>
                    <p className="mt-1 font-serif text-[22px] leading-tight text-cream-50 sm:text-[26px]">
                      Our own coach. Not a stock photo.
                    </p>
                  </div>
                </div>

                {/* Floating chip: Kashi 22 stops */}
                <Link
                  to="/routes/kashi-yatra"
                  className="absolute -bottom-7 right-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/92 px-4 py-3 shadow-deep backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:-right-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-sheen font-serif text-lg font-semibold text-ink-950">
                    22
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13px] font-bold text-cream-50">Kashi Yatra map</span>
                    <span className="block text-[11px] text-cream-100/60">22 sacred stops, one circuit</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
                </Link>

                {/* Floating chip: Since 1995 */}
                <div className="absolute -left-4 top-[57%] hidden -rotate-3 rounded-2xl border border-gold-300/40 bg-maroon-900/90 px-4 py-2.5 text-center shadow-deep backdrop-blur-md sm:block">
                  <span className="block font-serif text-[26px] leading-none text-gold-200">1995</span>
                  <span className="mt-1 block text-[9px] font-bold uppercase tracking-widest2 text-cream-100/65">
                    Established
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust stats strip */}
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-20 lg:grid-cols-4">
            {trustPoints.map((point) => (
              <div key={point.label} className="bg-ink-950/70 px-5 py-5 backdrop-blur-md sm:px-6 sm:py-6">
                <p className="font-serif text-[32px] leading-none text-gold-200 sm:text-[38px]">{point.value}</p>
                <p className="mt-2 text-[12px] font-semibold leading-snug text-cream-100/75 sm:text-[13px]">
                  {point.label}
                  {point.note && <span className="block text-[11px] font-normal text-cream-100/45">{point.note}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— Intro ————————————————— */}
      <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24 lg:py-28">
        <div className="container-svdt">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">The SVDT way</p>
              <h2 className="mt-4 text-balance text-[38px] font-medium leading-[1.02] tracking-[-0.015em] text-ink-900 sm:text-[48px] lg:text-[56px]">
                A travel house, <span className="italic text-maroon-700">not a call centre.</span>
              </h2>
              <div className="mt-6 space-y-4 text-pretty text-[15px] leading-relaxed text-ink-900/70 sm:text-base">
                <p>
                  Sri Vijaya Durga Travels began at Gokavaram Bus Stand in Rajamahendravaram in 1995,
                  founded by Adiredy Satyanarayana Guruswamy. Three decades on, the same family
                  still answers the phone, plans the route and sees every coach off.
                </p>
                <p>
                  We are pilgrims ourselves. That is why our yatras leave room for darshan, rest and
                  the unexpected; why our drivers know when to pause; and why your enquiry is
                  answered by a person who will remember your name when you travel.
                </p>
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  'Pilgrimage tours across India',
                  'Marriage & group transportation',
                  'Luxury coach rentals, with driver',
                  'Plans shaped around your dates',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-ink-800">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-cream-50">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <Link to="/about" className="link-arrow">
                  Read our story
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/trip-configurator" className="link-arrow">
                  Build your trip plan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="relative mx-auto max-w-[520px] pb-10 pl-6 sm:pl-10">
                <div
                  className="absolute left-0 top-8 h-[82%] w-[78%] rounded-[28px] border border-gold-500/50"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[26px] bg-maroon-950 shadow-card">
                  <img
                    src="/images/fleet/bus-blue-wave.webp"
                    alt="Side profile of a blue-and-white SVDT coach with sweeping wave graphics"
                    width="720"
                    height="366"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 right-2 w-[54%] overflow-hidden rounded-[22px] border-[5px] border-cream-50 bg-maroon-950 shadow-card sm:right-0">
                  <img
                    src="/images/fleet/bus-interior-rose.webp"
                    alt="Interior aisle of an SVDT coach with rose-coloured seat covers and green carpet"
                    width="540"
                    height="668"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-center"
                  />
                </div>
                <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-ink-950/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest2 text-gold-200 backdrop-blur-md sm:left-10">
                  Real SVDT coaches
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————— Featured pilgrimage tours ————————————————— */}
      <section className="relative overflow-hidden bg-cream-100 py-20 sm:py-24 lg:py-28">
        <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-svdt relative">
          <Reveal>
            <SectionHeading
              eyebrow="Signature yatras"
              title="Five sacred journeys, each planned with care."
              intro="From the 22-stop Kashi circuit to the hill shrine at Sabarimala — explore the route, see every stop and begin your plan on WhatsApp."
              action={
                <Link to="/routes" className="btn-outline-dark">
                  View all routes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          {kashi && (
            <Reveal className="mt-12">
              <article className="group overflow-hidden rounded-[36px] border border-ink-900/[0.07] bg-white shadow-soft transition-shadow duration-500 hover:shadow-card">
                <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                  <Link
                    to={`/routes/${kashi.slug}`}
                    className="relative block min-h-[300px] overflow-hidden bg-maroon-950 sm:min-h-[380px] lg:min-h-[460px]"
                    aria-label={`Explore ${kashi.name}`}
                  >
                    <img
                      src={kashi.image}
                      alt={kashi.imageAlt}
                      width="788"
                      height="1400"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-[50%_58%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-ink-950/20" />
                    <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/20 bg-ink-950/55 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream-50 backdrop-blur-md">
                      22 sacred stops
                    </span>
                    <span className="absolute right-5 top-5 inline-flex items-center rounded-full bg-gold-sheen px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-950 shadow-gold">
                      Signature Yatra
                    </span>
                    <div className="absolute inset-x-5 bottom-5 flex items-center gap-1.5 text-[12px] font-semibold text-cream-50/90 sm:inset-x-6 sm:bottom-6">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-300" aria-hidden="true" />
                      <span className="line-clamp-1">{kashi.location}</span>
                    </div>
                  </Link>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-11">
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-gold-600">
                      {kashi.eyebrow}
                    </p>
                    <h3 className="mt-3 text-balance text-[40px] font-medium leading-[0.98] tracking-[-0.015em] text-ink-900 sm:text-[48px]">
                      {kashi.name}
                    </h3>
                    <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-900/65">{kashi.summary}</p>

                    <ul className="mt-6 space-y-2.5">
                      {kashi.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-ink-800">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-cream-50">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink-900/[0.07] pt-5">
                      <Link to={`/routes/${kashi.slug}`} className="link-arrow">
                        Explore the map &amp; yatra
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900/35">
                        Since 1995
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherTours.map((tour, i) => (
              <Reveal key={tour.slug} delay={80 + i * 60}>
                <TourCard tour={tour} />
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-ink-900/50">
            Each circuit shown is our indicative travel plan from Rajamahendravaram. Final routes,
            darshan timings and departures are always confirmed personally before you travel.
          </p>
        </div>
      </section>

      {/* ————————————————— Services ————————————————— */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-20 text-cream-50 sm:py-24 lg:py-28">
        <CoachBlueprint className="pointer-events-none absolute -right-32 top-1/2 w-[980px] max-w-none -translate-y-1/2 text-gold-300/[0.05]" />
        <div className="container-svdt relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="What we plan"
              title="One family. Every kind of journey."
              intro="Pilgrimage, celebration, a reunion or a company outing — the coach and the plan are shaped around the people travelling."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon] || Compass
              const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              return (
                <Reveal key={service.id} delay={i * 70} className={span}>
                  <Link
                    to={service.href}
                    className="group flex h-full flex-col rounded-4xl border border-white/[0.09] bg-white/[0.035] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/40 hover:bg-white/[0.06] sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/10 text-gold-300 transition-colors group-hover:bg-gold-sheen group-hover:text-ink-950">
                        <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="font-serif text-[15px] italic text-gold-400/50">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-400/85">
                      {service.short}
                    </p>
                    <h3 className="mt-2 font-serif text-[28px] leading-[1.05] text-cream-50 sm:text-[30px]">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-cream-100/60">
                      {service.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-gold-200">
                      {service.linkLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ————————————————— Fleet highlights ————————————————— */}
      <section className="bg-cream-50 py-20 sm:py-24 lg:py-28">
        <div className="container-svdt">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <Reveal>
              <p className="eyebrow">Our buses</p>
              <h2 className="mt-4 text-balance text-[38px] font-medium leading-[1.02] tracking-[-0.015em] text-ink-900 sm:text-[48px] lg:text-[54px]">
                Coaches we know, <span className="italic text-maroon-700">down to the last seat.</span>
              </h2>
              <p className="mt-5 text-pretty text-[15px] leading-relaxed text-ink-900/65 sm:text-base">
                Seater and sleeper coaches, maintained for long pilgrim roads and late wedding nights.
                Every bus on this website is photographed from our own fleet — and the coach allocated
                to your trip is confirmed in writing before you travel.
              </p>

              <div className="mt-8 space-y-5">
                {fleetPromises.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-maroon-800 text-cream-50">
                      <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[22px] leading-tight text-ink-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-900/60">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/buses" className="btn-primary">
                  Explore our buses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={waLink('Namaste SVDT! I would like to know which coach is available for my journey.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask about a coach
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {fleetPreview.map((bus, i) => (
                  <Link
                    key={bus.id}
                    to="/buses"
                    className={`group relative overflow-hidden rounded-4xl border border-ink-900/[0.07] bg-maroon-950 shadow-soft ${
                      i === 0 ? 'col-span-2' : ''
                    }`}
                  >
                    <img
                      src={bus.image}
                      alt={bus.imageAlt}
                      width="720"
                      height="420"
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] ${
                        i === 0 ? 'aspect-[16/9]' : 'aspect-[4/5] sm:aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">{bus.tag}</p>
                      <p className="mt-1 font-serif text-[21px] leading-tight text-cream-50 sm:text-[24px]">
                        {bus.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ————————————————— Testimonials ————————————————— */}
      <section className="bg-cream-100 py-20 sm:py-24 lg:py-28">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow="Traveller voices"
              title="Trusted by families, again and again."
              intro="What travellers have written on our Google Business Profile — shared here exactly as published, with the review dates shown on the listing."
              action={
                <a
                  href={business.rating.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark"
                >
                  <StarRating value={5} className="h-4 w-4" emptyClassName="text-ink-900/15" />
                  <span className="font-bold">5.0 · 26 reviews</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.date + i} delay={i * 90}>
                <figure className="relative flex h-full flex-col rounded-4xl border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-7">
                  <QuoteMark className="h-8 w-8 text-gold-400/70" />
                  <div className="mt-4 flex items-center gap-3">
                    <StarRating value={t.rating} className="h-3.5 w-3.5" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-900/40">
                      {t.source}
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-900/75">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-ink-900/[0.07] pt-4 text-xs text-ink-900/45">
                    Review dated {t.date} · Google Business Profile
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-ink-900/45">
            Excerpts from publicly visible Google reviews, accessed December 2026. Names are not shown
            on the retrieved listing data.
          </p>
        </div>
      </section>

      {/* ————————————————— Kashi spotlight ————————————————— */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-20 text-cream-50 sm:py-24">
        <div className="container-svdt relative">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10">
            <img
              src="/images/destinations/kashi-vishwanath.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-maroon-950 via-maroon-950/92 to-maroon-950/55" />
            <div className="pattern-jaali absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-14">
              <div>
                <p className="eyebrow eyebrow-light">The flagship yatra</p>
                <h2 className="mt-4 text-balance text-[38px] font-medium leading-[1.0] tracking-[-0.015em] sm:text-[50px] lg:text-[58px]">
                  Sri Kashi Yatra.
                  <span className="block italic text-gold-300">22 stops. One map.</span>
                </h2>
                <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-cream-100/70">
                  Trace the whole circuit on an original interactive map — the outbound road from
                  Annavaram through Odisha, the darshan heartland of Kolkata, Gaya, Kashi and Ayodhya,
                  and the return through Prayagraj and Visakhapatnam to Rajamahendravaram. Every stop
                  opens its own photo and story.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/routes/kashi-yatra" className="btn-gold">
                    Open the Kashi map
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/trip-configurator?tour=kashi-yatra" className="btn-outline-light">
                    Plan this yatra
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { k: '10', t: 'Outbound stops', d: 'Annavaram to Sakshi Gopal' },
                  { k: '06', t: 'Darshan stops', d: 'Kolkata, Gaya, Kashi and Ayodhya' },
                  { k: '06', t: 'Return stops', d: 'Prayagraj, Vizag and home' },
                  { k: '22', t: 'Kshetralu · one circuit', d: 'Click every marker on the map' },
                ].map((c) => (
                  <div
                    key={c.t}
                    className="rounded-3xl border border-white/10 bg-ink-950/55 p-5 backdrop-blur-md"
                  >
                    <p className="font-serif text-[42px] leading-none text-gold-200">{c.k}</p>
                    <p className="mt-2 text-sm font-bold text-cream-50">{c.t}</p>
                    <p className="mt-1 text-xs leading-relaxed text-cream-100/55">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Begin your journey"
        title="Where shall we take you this year?"
        waMessage="Namaste Sri Vijaya Durga Travels! We are planning a journey and would like your help with dates, coach and itinerary."
      />
    </>
  )
}
