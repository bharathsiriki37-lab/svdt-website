import { Link } from 'react-router-dom'
import { ArrowRight, Check, CircleHelp, ImageIcon, Info, Ruler } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { WhatsAppIcon } from '../components/Icons'
import { fleet, fleetPromises } from '../data/fleet'
import { waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const fleetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Sri Vijaya Durga Travels coach photographs',
  itemListElement: fleet.map((bus, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'ImageObject',
      name: bus.name,
      description: bus.observed,
      contentUrl: `https://www.srivijayadurgatravels.com${bus.image}`,
    },
  })),
}

const coachMessage = (bus) =>
  `Namaste Sri Vijaya Durga Travels! I am interested in the "${bus.name}" shown on your website. Could you tell me the seating layout, capacity, amenities and the coach available for my dates?`

const confirmRows = [
  {
    icon: Ruler,
    label: 'Seating layout & capacity',
    text: 'The number of seats or berths, seat type and legroom for the specific coach allocated to your journey.',
  },
  {
    icon: Check,
    label: 'Amenities fitted on that coach',
    text: 'Push-back recline, charging points, curtains, drinking water, blankets, air-conditioning — whatever is actually fitted.',
  },
  {
    icon: ImageIcon,
    label: 'The exact vehicle record',
    text: 'Registration and photos of the allocated coach, so there are no surprises on the morning of departure.',
  },
]

export default function Buses() {
  useSeo({
    title: 'Our Buses | Real SVDT Coaches & Interiors | Sri Vijaya Durga Travels',
    description:
      'See real photographs of Sri Vijaya Durga Travels coaches and interiors, with what each photo shows, seating configuration notes and enquiry links on WhatsApp. Vehicle allocation, capacity and amenities are confirmed in writing.',
    path: '/buses',
    image: '/images/fleet/bus-front-maroon.webp',
    jsonLd: fleetJsonLd,
  })

  return (
    <>
      <PageHero
        eyebrow="Our buses"
        title="Real coaches. Real photographs. No stock buses."
        intro="Every image below is a photograph of a Sri Vijaya Durga Travels coach from our own public operator gallery. We tell you what the photo shows — and what we confirm in writing before you travel."
        image="/images/fleet/bus-blue-wave.webp"
        imageAlt=""
      >
        <a
          href={waLink('Namaste SVDT! I would like to ask about a coach for my journey — seating, amenities and availability for my dates.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold btn-lg"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Ask about a coach
        </a>
        <Link to="/trip-configurator" className="btn-outline-light btn-lg">
          Plan your trip first
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Intro facts */}
      <section className="bg-cream-50 py-14 sm:py-16">
        <div className="container-svdt">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: 'Own gallery', label: 'Every photo is an SVDT coach or interior — nothing borrowed.' },
              { k: '2+2 seater', label: 'Public redBus profile lists Non-A/C seater and push-back types.' },
              { k: 'Seater & sleeper', label: 'Both interior types appear in our gallery, subject to allocation.' },
              { k: 'In writing', label: 'Layout, capacity and amenities are confirmed before departure.' },
            ].map((item) => (
              <div key={item.k} className="rounded-3xl border border-ink-900/[0.07] bg-white p-5 shadow-soft sm:p-6">
                <p className="font-serif text-[26px] leading-none text-maroon-800">{item.k}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-900/60">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-3xl border border-gold-500/30 bg-gold-100/50 p-5 text-[13px] leading-relaxed text-ink-900/70 sm:p-6">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" aria-hidden="true" />
            <p>
              <span className="font-bold text-ink-900">A note on honesty:</span> this is a photographic record of
              coaches observed in our gallery, not a live count of our fleet. Some photographs may show the same
              vehicle at different times. Coaches, seat counts and amenity fitments can vary between trips, so we
              never publish a specification we have not confirmed for your dates. Tell us your group size and we
              will offer the right coach in writing.
            </p>
          </div>
        </div>
      </section>

      {/* Fleet catalogue */}
      <section className="bg-cream-100 py-16 sm:py-20 lg:py-24">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow="Photo records"
              title="A closer look at our coaches."
              intro="Exterior liveries and interior layouts from the SVDT gallery. Each card notes what can be seen in the photograph and what is confirmed for your journey."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {fleet.map((bus, i) => {
              const wide = i === 0
              const interior = bus.tag.startsWith('Interior')
              return (
                <Reveal key={bus.id} delay={(i % 2) * 90} className={wide ? 'md:col-span-2' : ''}>
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-4xl border border-ink-900/[0.07] bg-white shadow-soft transition-shadow duration-500 hover:shadow-card ${
                      wide ? 'lg:grid lg:grid-cols-[1.06fr_1fr]' : ''
                    }`}
                  >
                    <div className={`relative overflow-hidden bg-maroon-950 ${wide ? 'min-h-[260px] lg:min-h-full' : ''}`}>
                      <img
                        src={bus.image}
                        alt={bus.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={`w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] ${
                          wide
                            ? 'aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full'
                            : 'aspect-[16/11] object-center'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-ink-950/10" />
                      <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/20 bg-ink-950/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream-50 backdrop-blur-md">
                        {bus.tag}
                      </span>
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink-900 backdrop-blur">
                        <ImageIcon className="h-3 w-3 text-maroon-700" aria-hidden="true" />
                        SVDT gallery photograph
                      </span>
                    </div>

                    <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? 'lg:justify-center lg:p-9' : ''}`}>
                      <h3
                        className={`font-serif font-medium leading-[1.05] tracking-[-0.01em] text-ink-900 ${
                          wide ? 'text-[32px] sm:text-[38px]' : 'text-[30px] sm:text-[34px]'
                        }`}
                      >
                        {bus.name}
                      </h3>
                      <p className="mt-3 text-[14px] leading-relaxed text-ink-900/65">{bus.observed}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {bus.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-ink-900/[0.09] bg-cream-50 px-3 py-1.5 text-[11px] font-bold text-ink-900/65"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>

                      <dl className="mt-6 space-y-4 border-t border-ink-900/[0.08] pt-5 text-sm">
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                            Seating configuration
                          </dt>
                          <dd className="mt-1 leading-relaxed text-ink-900/75">{bus.configuration}</dd>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                              Capacity
                            </dt>
                            <dd className="mt-1 font-semibold leading-snug text-ink-900/80">{bus.capacity}</dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                              Amenities
                            </dt>
                            <dd className="mt-1 leading-snug text-ink-900/70">{bus.amenities}</dd>
                          </div>
                        </div>
                      </dl>

                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
                        <a
                          href={waLink(coachMessage(bus))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary btn-sm"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Enquire about this coach
                        </a>
                        <Link to="/trip-configurator" className="link-arrow text-xs">
                          Build a trip plan
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                      {interior && <span className="sr-only">Interior photograph</span>}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* What we confirm */}
      <section className="bg-cream-50 py-16 sm:py-20 lg:py-24">
        <div className="container-svdt">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
            <Reveal>
              <p className="eyebrow">Before every departure</p>
              <h2 className="mt-4 text-balance text-[36px] font-medium leading-[1.03] tracking-[-0.015em] text-ink-900 sm:text-[46px]">
                What the photo shows is a start. <span className="italic text-maroon-700">What we confirm is a promise.</span>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-900/65 sm:text-base">
                Coaches move between routes, and fitments can differ even within the same livery. So we keep
                published specifications deliberately honest: the photographs are real, and everything that
                affects your comfort is confirmed for the actual vehicle allocated to your journey.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-900/65 sm:text-base">
                Send us your dates, group size and route. We will reply on WhatsApp with the coach we recommend,
                its layout and the amenities fitted on it.
              </p>
              <a
                href={waLink('Namaste SVDT! Please help us choose a coach. Our group size is ___ and our route is ___.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-7"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Ask us to match a coach
              </a>
            </Reveal>

            <Reveal delay={100}>
              <div className="overflow-hidden rounded-4xl border border-ink-900/[0.07] bg-white shadow-soft">
                {confirmRows.map((row, i) => {
                  const Icon = row.icon
                  return (
                    <div
                      key={row.label}
                      className={`flex gap-4 p-6 sm:p-7 ${i > 0 ? 'border-t border-ink-900/[0.07]' : ''}`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon-800 text-cream-50">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-[23px] leading-tight text-ink-900">{row.label}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60">{row.text}</p>
                      </div>
                    </div>
                  )
                })}
                <div className="flex items-start gap-3 border-t border-gold-500/25 bg-gold-100/45 p-5 text-xs leading-relaxed text-ink-900/60 sm:px-7">
                  <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" aria-hidden="true" />
                  <span>
                    We do not publish per-vehicle seat counts, registration numbers or amenity lists because they
                    are not declared on our public profiles. Anything not confirmed in writing is not promised.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Promises band */}
      <section className="relative isolate overflow-hidden bg-maroon-depth py-16 text-cream-50 sm:py-20">
        <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-svdt relative">
          <div className="grid gap-5 md:grid-cols-3">
            {fleetPromises.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="h-full rounded-4xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                  <span className="font-serif text-[30px] italic leading-none text-gold-300/80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-serif text-[26px] leading-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/65">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Coach hire & group travel"
        title="Tell us about your group. We will match the coach."
        waMessage="Namaste SVDT! We are looking for a coach for our group. Please help us with the right vehicle, layout and availability for our dates."
        showConfigurator
      />
    </>
  )
}
