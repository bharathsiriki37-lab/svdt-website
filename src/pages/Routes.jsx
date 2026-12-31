import { Link } from 'react-router-dom'
import { ArrowRight, Compass, MapPin, Route as RouteIcon } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TourCard from '../components/TourCard'
import CTASection from '../components/CTASection'
import { WhatsAppIcon } from '../components/Icons'
import { getStopDestination, tours } from '../data/tours'
import { waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const routesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Signature pilgrimage routes by Sri Vijaya Durga Travels',
  itemListElement: tours.map((tour, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: tour.name,
    url: `https://www.srivijayadurgatravels.com/routes/${tour.slug}`,
  })),
}

export default function Routes() {
  useSeo({
    title: 'Signature Routes | Kashi, Srisailam, Rameswaram, Sabarimala & Shirdi | SVDT',
    description:
      'Explore five signature pilgrimage routes from Rajamahendravaram: the 22-stop Kashi Yatra with interactive map, Srisailam Mallikarjuna, Rameswaram Ramanathaswamy, Sabarimala Ayyappa Swamy and Shirdi Sai Baba Darshan.',
    path: '/routes',
    image: '/images/destinations/kashi-vishwanath.webp',
    jsonLd: routesJsonLd,
  })

  const featured = tours.find((t) => t.featured)
  const others = tours.filter((t) => !t.featured)

  return (
    <>
      <PageHero
        eyebrow="Signature routes"
        title="Five yatras. One trusted travel house."
        intro="Each route below is a complete, planned circuit from Rajamahendravaram — with the stops in order, real photographs of every destination and an interactive map to explore before you enquire."
        image="/images/destinations/kashi-vishwanath.webp"
        imageAlt=""
      >
        <Link to="/routes/kashi-yatra" className="btn-gold btn-lg">
          Explore the Kashi Yatra map
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/trip-configurator" className="btn-outline-light btn-lg">
          Build your trip plan
        </Link>
      </PageHero>

      {/* How routes are marked */}
      <section className="border-b border-ink-900/[0.06] bg-cream-50 py-8">
        <div className="container-svdt">
          <div className="flex flex-col gap-4 text-sm text-ink-900/65 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-maroon-700 bg-cream-50" /> Start
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-maroon-700 bg-gold-400" /> En route / darshan
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-gold-300 bg-maroon-700" /> Final destination
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-px w-5 border-t-2 border-dashed border-maroon-600" /> Return journey
              </span>
            </div>
            <p className="text-xs text-ink-900/45">
              Routes shown are indicative plans — final order is confirmed around temple schedules and your dates.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Kashi */}
      {featured && (
        <section className="bg-cream-50 py-16 sm:py-20">
          <div className="container-svdt">
            <Reveal>
              <article className="relative isolate overflow-hidden rounded-[36px] border border-ink-900/[0.07] bg-ink-950 text-cream-50 shadow-card">
                <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="relative min-h-[300px] overflow-hidden sm:min-h-[380px]">
                    <img
                      src={featured.image}
                      alt={featured.imageAlt}
                      width="788"
                      height="1400"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink-950/10 lg:to-ink-950" />
                    <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-gold-sheen px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-950 shadow-gold">
                      The flagship yatra
                    </span>
                    <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink-950/60 px-3.5 py-2 text-xs font-bold text-cream-50 backdrop-blur-md">
                      <MapPin className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                      22 sacred stops · 3 legs
                    </span>
                  </div>

                  <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <div className="pattern-jaali pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">{featured.eyebrow}</p>
                    <h2 className="mt-3 text-balance font-serif text-[40px] font-medium leading-[0.98] tracking-[-0.015em] sm:text-[52px]">
                      Sri Kashi Yatra
                    </h2>
                    <p className="mt-4 text-pretty text-[15px] leading-relaxed text-cream-100/70">{featured.summary}</p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        { n: '10', l: 'Outbound stops' },
                        { n: '06', l: 'Darshan stops' },
                        { n: '06', l: 'Return stops' },
                      ].map((s) => (
                        <div key={s.l} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center">
                          <p className="font-serif text-[28px] leading-none text-gold-200">{s.n}</p>
                          <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cream-100/55">
                            {s.l}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link to={`/routes/${featured.slug}`} className="btn-gold">
                        Open interactive map
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/trip-configurator?tour=${featured.slug}`}
                        className="btn-outline-light"
                      >
                        Plan this yatra
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {/* Other tours */}
      <section className="bg-cream-100 py-16 sm:py-20 lg:py-24">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow="Four more sacred journeys"
              title="Jyotirlingas, Char Dham and beloved saints."
              intro="Each of these yatras leaves from Rajamahendravaram with a Kanaka Durga darshan at Vijayawada en route. Open a route to see its map, stops and photographs."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {others.map((tour, i) => (
              <Reveal key={tour.slug} delay={(i % 2) * 80}>
                <div className="flex h-full flex-col">
                  <TourCard tour={tour} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding the explorer */}
      <section className="bg-cream-50 pb-16 pt-4 sm:pb-20">
        <div className="container-svdt">
          <div className="grid gap-5 rounded-[32px] border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-3 lg:p-10">
            {[
              {
                icon: RouteIcon,
                title: 'A sequence you can follow',
                text: 'Every stop is numbered in travelling order — start, en-route or darshan stops, final destination and the return leg.',
              },
              {
                icon: Compass,
                title: 'Photos that belong to the place',
                text: 'Each destination has its own authentic photograph and description, so the place you read about is the place you see.',
              },
              {
                icon: MapPin,
                title: 'Plans, not promises',
                text: 'The maps are indicative circuits, not driving directions or fixed schedules. We confirm the final itinerary with you in writing.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream-100 text-maroon-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[23px] leading-tight text-ink-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60">{item.text}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={waLink('Namaste SVDT! I would like help choosing the right yatra for our group.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Not sure which yatra? Ask us
            </a>
            <Link to="/trip-configurator" className="btn-outline-dark">
              Build a custom trip
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your yatra, your dates"
        title="Every sacred journey begins with a conversation."
        waMessage="Namaste Sri Vijaya Durga Travels! We are planning a pilgrimage and would like your guidance on the right yatra, dates and coach."
      />
    </>
  )
}
