import { Link } from 'react-router-dom'
import { ArrowRight, Award, HeartHandshake, MapPin, ShieldCheck, Sparkles, Users, Clock3 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import StarRating from '../components/StarRating'
import { CoachBlueprint, WhatsAppIcon } from '../components/Icons'
import { aboutHighlights, business } from '../data/business'
import { waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const highlightIcons = [Award, ShieldCheck, Users, Clock3]

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Sri Vijaya Durga Travels',
  url: 'https://www.srivijayadurgatravels.com/about',
  mainEntity: { '@id': 'https://www.srivijayadurgatravels.com/#business' },
}

export default function About() {
  useSeo({
    title: 'About Us | A Legacy of Journeys, A Commitment to Trust | Sri Vijaya Durga Travels',
    description:
      'Established in 1995 and rooted in Rajamahendravaram, Sri Vijaya Durga Travels is a family-run travel house founded by Adiredy Satyanarayana Guruswamy. Luxury 2+2 coaches, safe and on-time journeys, experienced drivers and 24×7 support.',
    path: '/about',
    image: '/images/fleet/bus-front-maroon.webp',
    jsonLd: aboutJsonLd,
  })

  return (
    <>
      <PageHero
        eyebrow="OUR LEGACY • OUR JOURNEY"
        title="A Legacy of Journeys. A Commitment to Trust."
        intro="Three decades of planning sacred yatras, wedding journeys and group tours from Gokavaram Bus Stand, Rajamahendravaram — with the same family at the wheel."
        image="/images/fleet/bus-blue-wave.webp"
        imageAlt=""
      />

      {/* Story */}
      <section className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24">
        <div className="container-svdt">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <Reveal>
              <p className="eyebrow">OUR LEGACY • OUR JOURNEY</p>
              <h2 className="mt-4 text-balance text-[36px] font-medium leading-[1.02] tracking-[-0.015em] text-ink-900 sm:text-[46px] lg:text-[52px]">
                A Legacy of Journeys. <span className="block italic text-maroon-700">A Commitment to Trust.</span>
              </h2>
              <div className="mt-6 space-y-4 text-pretty text-[15px] leading-relaxed text-ink-900/70 sm:text-[16.5px]">
                <p>
                  Established in 1995 and rooted in Rajamahendravaram, Sri Vijaya Durga Travels was built on a
                  simple promise: every traveller who steps into our care should be treated like family. From our
                  desk at Gokavaram Bus Stand, we have spent three decades planning pilgrimages, wedding journeys
                  and group tours across India — pairing the warmth of a family-run travel house with the
                  discipline of an experienced coach operator.
                </p>
                <p>
                  The roads have changed. The buses have changed. The way we look after our people has not. We
                  still answer our own phones, plan each yatra by hand and stand at the bus until the last
                  passenger is seated. It is a slower way of doing things, and it is the reason families come
                  back to us for the journeys that matter most.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/routes" className="btn-primary">
                  Explore our signature routes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={business.rating.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink-900/10 bg-white px-5 py-3 text-sm shadow-sm transition-colors hover:border-gold-500/50"
                >
                  <StarRating value={5} className="h-4 w-4" />
                  <span className="font-bold text-ink-900">5.0</span>
                  <span className="text-ink-900/55">· 26 Google reviews</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative mx-auto max-w-[500px]">
                <div
                  className="absolute -bottom-4 -right-4 h-[88%] w-[88%] rounded-[30px] border border-gold-500/50"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[28px] border border-ink-900/[0.07] bg-maroon-950 shadow-card">
                  <img
                    src="/images/fleet/bus-front-maroon.webp"
                    alt="Front of a maroon Sri Vijaya Durga Travels coach with SVDT windshield branding"
                    width="560"
                    height="368"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest2 text-gold-300">Since 1995</p>
                    <p className="mt-1 font-serif text-[24px] leading-tight text-cream-50">
                      Rooted at Gokavaram Bus Stand, Rajamahendravaram.
                    </p>
                  </div>
                </div>
                <div className="absolute -top-5 left-4 rounded-2xl bg-white px-2 py-1.5 shadow-card ring-1 ring-black/5 sm:left-5">
                  <img
                    src="/images/brand/svdt-logo.png"
                    alt="Sri Vijaya Durga Travels — official logo"
                    width="891"
                    height="752"
                    className="h-16 w-auto sm:h-20"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <div className="container-svdt">
          <Reveal>
            <SectionHeading
              eyebrow="What we stand for"
              title="Four promises that travel with you."
              intro="These are not slogans on a brochure. They are the standards our family has kept for every group that has trusted us with their journey."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutHighlights.map((h, i) => {
              const Icon = highlightIcons[i] || Sparkles
              return (
                <Reveal key={h.title} delay={i * 80}>
                  <div className="group h-full rounded-4xl border border-ink-900/[0.07] bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-800 text-cream-50 transition-colors duration-300 group-hover:bg-gold-sheen group-hover:text-ink-950">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-[26px] leading-[1.05] text-ink-900">{h.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-900/60">{h.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-20 text-cream-50 sm:py-24 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-maroon-depth opacity-90" />
        <div className="pattern-arches pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <CoachBlueprint className="pointer-events-none absolute -left-32 bottom-0 -z-10 w-[900px] max-w-none text-gold-200/[0.055]" />

        <div className="container-svdt relative">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
            {/* Real bus, integrated quietly */}
            <Reveal className="order-2 lg:order-1">
              <figure className="relative mx-auto max-w-[520px]">
                <div className="overflow-hidden rounded-[30px] border border-white/10 bg-maroon-950 shadow-deep">
                  <img
                    src="/images/fleet/bus-front-white.webp"
                    alt="A dark-bodied SVDT coach with yellow line livery, photographed for the operator’s gallery"
                    width="540"
                    height="366"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-4 px-1 text-xs text-cream-100/50">
                  <span>An SVDT coach from our own operator gallery.</span>
                  <span className="shrink-0 font-serif text-sm italic text-gold-300/80">Since 1995</span>
                </figcaption>
                <div
                  className="pointer-events-none absolute -right-5 -top-5 hidden h-28 w-28 rounded-full border border-gold-400/30 sm:block"
                  aria-hidden="true"
                />
              </figure>
            </Reveal>

            <Reveal delay={100} className="order-1 lg:order-2">
              <p className="eyebrow eyebrow-light eyebrow-plain">THE FOUNDER</p>
              <h2 className="mt-4 text-balance text-[38px] font-medium leading-[1.02] tracking-[-0.015em] sm:text-[50px] lg:text-[58px]">
                The Vision Behind <span className="block italic text-gold-300">Our Journey.</span>
              </h2>

              <div className="mt-7 max-w-xl space-y-5 text-pretty text-[15px] leading-relaxed text-cream-100/70 sm:text-base">
                <p>
                  Some journeys are measured in kilometres. Others are measured in the lives they touch. When
                  Adiredy Satyanarayana Guruswamy opened the doors of Sri Vijaya Durga Travels in 1995, he carried
                  with him a quiet conviction: that a travel service is not built on buses alone, but on the trust
                  of the people who step into them.
                </p>
                <p>
                  He believed that every pilgrim deserved to reach their temple with dignity, every bride’s family
                  deserved to travel together, and every traveller — however far from home — deserved to feel
                  looked after. That belief became our way of working: plan carefully, speak honestly, and never
                  promise what the road cannot keep.
                </p>
                <p className="text-cream-100/55">
                  Today, three decades later, his name still travels with every coach that leaves Gokavaram Bus
                  Stand — not as a monument, but as a standard.
                </p>
              </div>

              <div className="mt-9 border-t border-gold-400/30 pt-6">
                <p className="font-serif text-[26px] font-semibold uppercase leading-tight tracking-[0.04em] text-gold-200 sm:text-[32px]">
                  ADIREDY SATYANARAYANA GURUSWAMY
                </p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-widest2 text-cream-100/55">
                  FOUNDER · SRI VIJAYA DURGA TRAVELS
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Legacy numbers + location */}
      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="container-svdt">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                k: '1995',
                t: 'A founding year',
                d: 'Three decades of serving pilgrims, families and groups from Rajamahendravaram.',
              },
              {
                icon: MapPin,
                k: '1 home desk',
                t: 'Gokavaram Bus Stand',
                d: 'Shop No. 7, Municipal Shopping Complex — the same address our travellers know.',
              },
              {
                icon: Sparkles,
                k: '5 yatras',
                t: 'Signature pilgrimage routes',
                d: 'Kashi, Srisailam, Rameswaram, Sabarimala and Shirdi — each mapped stop by stop.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.k} delay={i * 80}>
                  <div className="h-full rounded-4xl border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream-100 text-maroon-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-[30px] italic leading-none text-gold-600/60">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-widest2 text-gold-600">{item.k}</p>
                    <h3 className="mt-1.5 font-serif text-[26px] leading-tight text-ink-900">{item.t}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-900/60">{item.d}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Exact CTA */}
      <section className="relative isolate overflow-hidden bg-maroon-depth py-16 text-cream-50 sm:py-20">
        <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-svdt relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-light">Start a conversation</p>
            <h2 className="mt-4 text-balance text-[36px] font-medium leading-[1.02] tracking-[-0.015em] sm:text-[46px]">
              Your next journey deserves the same care.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-cream-100/70">
              Tell us where you would like to go. We will reply personally with a plan shaped around your dates,
              your group and the road ahead.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <a
              href={waLink('Namaste Sri Vijaya Durga Travels! I would like to get my travel plan on WhatsApp.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold btn-lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Get Your Travel Plan on WhatsApp
            </a>
            <Link to="/buses" className="btn-outline-light btn-lg">
              Explore Our Buses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="container-svdt relative mt-7">
          <Link to="/trip-configurator" className="inline-flex items-center gap-2 text-sm font-bold text-gold-200 transition-colors hover:text-gold-100">
            Or build your plan step by step in the Trip Configurator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
