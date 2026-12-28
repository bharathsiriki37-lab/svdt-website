import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronRight,
  Compass,
  Info,
  MapPin,
  Sparkles,
  Target,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TourExplorer from '../components/TourExplorer'
import TourCard from '../components/TourCard'
import CTASection from '../components/CTASection'
import { CoachBlueprint, WhatsAppIcon } from '../components/Icons'
import { getStopDestination, kashiLegs, tourBySlug, tours } from '../data/tours'
import { waLink, tourWaMessage } from '../lib/wa'
import { useSeo } from '../lib/seo'

export default function TourDetail() {
  const { slug } = useParams()
  const tour = tourBySlug[slug]

  useSeo({
    title: tour
      ? `${tour.name} | Route, Map & Stops | Sri Vijaya Durga Travels`
      : 'Signature Routes | Sri Vijaya Durga Travels',
    description: tour
      ? `${tour.summary} Explore the ${tour.stops.length}-stop route map, destination photographs and trip details, then plan on WhatsApp.`
      : 'Explore the signature pilgrimage routes of Sri Vijaya Durga Travels.',
    path: tour ? `/routes/${tour.slug}` : '/routes',
    image: tour ? tour.image : '/images/destinations/kashi-vishwanath.webp',
    jsonLd: tour
      ? {
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: tour.name,
          description: tour.summary,
          touristType: tour.bestFor,
          image: `https://www.srivijayadurgatravels.com${tour.image}`,
          provider: { '@id': 'https://www.srivijayadurgatravels.com/#business' },
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: tour.stops.length,
            itemListElement: tour.stops.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'TouristAttraction',
                name: getStopDestination(s).name,
                address: getStopDestination(s).place,
              },
            })),
          },
        }
      : null,
  })

  if (!tour) return <Navigate to="/routes" replace />

  // Reviews are only fetched from the tour data; nothing here is invented.
  const otherTours = tours.filter((t) => t.slug !== tour.slug).slice(0, 3)
  const isKashi = tour.slug === 'kashi-yatra'

  const factCards = [
    { label: 'Starting point', value: 'Rajamahendravaram, AP', icon: MapPin },
    { label: 'Primary destination', value: tour.shortName, icon: Target },
    { label: 'Mapped stops', value: `${tour.stops.length} in sequence`, icon: Compass },
    { label: 'Travel theme', value: tour.theme, icon: Sparkles },
  ]

  return (
    <>
      <PageHero
        eyebrow={tour.eyebrow}
        title={tour.name}
        intro={tour.summary}
        image={tour.image}
        imageAlt=""
      >
        <a href="#yatra-map" className="btn-gold btn-lg">
          Explore the map
          <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
        </a>
        <Link to={`/trip-configurator?tour=${tour.slug}`} className="btn-outline-light btn-lg">
          Plan this yatra
        </Link>
        <a
          href={waLink(tourWaMessage(tour))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-bold text-cream-100/80 transition-colors hover:text-gold-200"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#62D394]" />
          Ask on WhatsApp
        </a>
      </PageHero>

      {/* Breadcrumb + facts */}
      <section className="border-b border-ink-900/[0.06] bg-cream-50">
        <div className="container-svdt py-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-900/45">
            <Link to="/" className="transition-colors hover:text-maroon-700">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link to="/routes" className="transition-colors hover:text-maroon-700">
              Signature Routes
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="font-semibold text-ink-900/70">{tour.name}</span>
          </nav>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {factCards.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-ink-900/[0.07] bg-white px-4 py-3.5 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-100 text-maroon-700">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-900/40">
                      {f.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold text-ink-900">{f.value}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="bg-cream-50 py-14 sm:py-16 lg:py-20">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow={isKashi ? 'The 22-stop circuit' : 'The route'}
              title={isKashi ? 'Twenty-two stops. One interactive yatra map.' : 'The yatra, stop by stop.'}
              intro={
                isKashi
                  ? 'Start at Rajamahendravaram and follow the numbered markers north to Kashi Vishwanath, then home again on the dashed return route. Select any marker, stop name or use the arrows to see its photo, place and experiences.'
                  : 'Select a numbered marker or stop name to see the destination photograph, its place on the route and what to experience there.'
              }
            />
          </Reveal>

          <Reveal className="mt-4">
            <p className="inline-flex items-start gap-2 rounded-2xl border border-gold-500/25 bg-gold-100/45 px-4 py-3 text-xs leading-relaxed text-ink-900/60">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon-700" aria-hidden="true" />
              <span>
                {isKashi
                  ? 'The nine old-city Kashi shrines sit close together on any map of India, so they are grouped at Varanasi in the overview. Zoom to “Kashi Darshan” — or select any shrine from the list — to see all ten fan out from their true locations. Coordinates are schematic; the map is not to scale.'
                  : 'Stops are joined in travelling order with a solid line, and the return leg is dashed. Coordinates are schematic and the map is not to scale.'}
              </span>
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <TourExplorer tour={tour} />
          </Reveal>

          <p className="mt-5 text-xs leading-relaxed text-ink-900/45">
            Each destination has its own authentic photograph — no place shares an image with another. Photo sources
            and licences are listed on the{' '}
            <Link to="/photo-credits" className="font-semibold text-maroon-700 underline decoration-gold-500/50 underline-offset-2">
              photo credits page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Kashi legs */}
      {isKashi && (
        <section className="relative isolate overflow-hidden bg-ink-950 py-16 text-cream-50 sm:py-20">
          <CoachBlueprint className="pointer-events-none absolute -right-24 top-1/2 w-[900px] max-w-none -translate-y-1/2 text-gold-300/[0.05]" />
          <div className="container-svdt relative">
            <Reveal>
              <SectionHeading
                light
                eyebrow="An indicative circuit"
                title="Three legs, planned as one yatra."
                intro="Our flagship circuit folds the journey and the destination together — outbound darshan, the Kashi cluster and the road home through Bihar and Telangana."
              />
            </Reveal>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {kashiLegs.map((leg, i) => (
                <Reveal key={leg.id} delay={i * 90}>
                  <div className="relative h-full overflow-hidden rounded-4xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full border border-gold-400/30 bg-gold-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                        Leg {String(i + 1).padStart(2, '0')} · {leg.label}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cream-100/45">
                        {leg.range}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-[28px] leading-[1.05] text-cream-50">{leg.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-100/65">{leg.description}</p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-cream-100/45">
                      {leg.id === 'outbound' &&
                        'The first darshan is at Kanaka Durga, Vijayawada, followed by Yadadri, Koradi, the Narmada at Bhedaghat, Chitrakoot, Prayagraj and Ayodhya.'}
                      {leg.id === 'kashi' &&
                        'Annapurna, Vishalakshi, Kaal Bhairav, Sankat Mochan, Durga Kund, Tulsi Manas, New Vishwanath at BHU, Dashashwamedh Ghat, Manikarnika Ghat and Kashi Vishwanath.'}
                      {leg.id === 'return' &&
                        'Sarnath, Vishnupad at Gaya, the Mahabodhi Temple at Bodh Gaya and Bhadrachalam on the Godavari, before Rajamahendravaram.'}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trip details */}
      <section className="bg-cream-50 py-16 sm:py-20 lg:py-24">
        <div className="container-svdt">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Trip details</p>
              <h2 className="mt-4 text-balance text-[36px] font-medium leading-[1.03] tracking-[-0.015em] text-ink-900 sm:text-[46px]">
                About this yatra
              </h2>
              <div className="mt-6 space-y-4 text-pretty text-[15px] leading-relaxed text-ink-900/70 sm:text-base">
                {tour.overview.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="text-[11px] font-bold uppercase tracking-widest2 text-gold-600">
                  Journey highlights
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {tour.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-ink-800">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-cream-50">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {tour.gallery.length > 0 && (
                <div className="mt-9 grid grid-cols-2 gap-4">
                  {tour.gallery.map((g) => (
                    <figure
                      key={g.image}
                      className="overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-maroon-950 shadow-soft"
                    >
                      <img
                        src={g.image}
                        alt={g.alt}
                        width="1050"
                        height="1400"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </figure>
                  ))}
                  <figure className="overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-maroon-950 shadow-soft">
                    <img
                      src={tour.image}
                      alt={tour.imageAlt}
                      width="930"
                      height="1400"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </figure>
                </div>
              )}
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-5">
                <div className="rounded-[32px] border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-8">
                  <h3 className="font-serif text-[28px] leading-tight text-ink-900">Planning notes</h3>
                  <ul className="mt-5 space-y-4">
                    {tour.planningNotes.map((note) => (
                      <li key={note.slice(0, 28)} className="flex items-start gap-3 text-sm leading-relaxed text-ink-900/70">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                        {note}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-start gap-3 rounded-2xl bg-cream-100 p-4">
                    <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-ink-900/60">
                      <span className="font-bold text-ink-900">Best suited for:</span> {tour.bestFor}
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[32px] bg-maroon-depth p-6 text-cream-50 shadow-card sm:p-8">
                  <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                  <div className="relative">
                    <p className="eyebrow eyebrow-light">Plan your yatra</p>
                    <h3 className="mt-3 font-serif text-[30px] leading-[1.05]">
                      Tell us your dates. We will shape the journey.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-100/65">
                      No fares, dates or seats are promised online. Send your enquiry and our team will reply with
                      the plan, coach and next steps in writing.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Link to={`/trip-configurator?tour=${tour.slug}`} className="btn-gold">
                        Open trip configurator
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={waLink(tourWaMessage(tour))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-light"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        WhatsApp us
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-[32px] border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-8">
                  <h3 className="font-serif text-[24px] leading-tight text-ink-900">Prefer a different journey?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-900/60">
                    We also plan customised packages, marriage transportation and group tours across India.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    <Link to="/trip-configurator?purpose=Customized%20travel%20package" className="link-arrow text-xs">
                      Build a custom trip
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link to="/buses" className="link-arrow text-xs">
                      See our coaches
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* More yatras */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow="More signature yatras"
              title="Continue exploring."
              action={
                <Link to="/routes" className="btn-outline-dark">
                  All five routes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {otherTours.map((t, i) => (
              <Reveal key={t.slug} delay={i * 80}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={`${tour.shortName} yatra`}
        title="Your seats are not booked until we speak."
        text="This page is a travel plan, not a checkout. Share your dates and group size on WhatsApp and our Rajamahendravaram team will confirm availability, the coach and the fare with you personally."
        waMessage={tourWaMessage(tour)}
      />
    </>
  )
}
