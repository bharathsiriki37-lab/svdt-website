import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ExternalLink, MapPin, Stamp } from 'lucide-react'
import KashiMap from './KashiMap'
import RouteMap from './RouteMap'
import { WhatsAppIcon } from './Icons'
import { getStopDestination, kashiLegs, roleLabels } from '../data/tours'
import { destinationCredits } from '../data/credits'
import { waLink } from '../lib/wa'

const ROLE_BADGE = {
  start: 'bg-cream-50 text-maroon-900 ring-maroon-900/15',
  outbound: 'bg-gold-100 text-gold-700 ring-gold-600/25',
  intermediate: 'bg-gold-100 text-gold-700 ring-gold-600/25',
  darshan: 'bg-teal-900 text-cream-50 ring-teal-900/20',
  final: 'bg-maroon-800 text-cream-50 ring-maroon-800/20',
  return: 'bg-teal-800/10 text-teal-900 ring-teal-800/20',
}

const ROLE_TEXT = {
  start: 'Start',
  outbound: 'Outbound stop',
  intermediate: 'En route',
  darshan: 'Kashi darshan',
  final: 'Final destination',
  return: 'Return journey',
}

function StepList({ title, caption, stops, startIndex, selected, onSelect }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="font-serif text-[22px] leading-none text-ink-900 xl:text-[20px]">{title}</h4>
        <span className="shrink-0 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-ink-900/35">{caption}</span>
      </div>
      <ol className="mt-3.5 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
        {stops.map((stop, j) => {
          const index = startIndex + j
          const dest = getStopDestination(stop)
          const active = index === selected
          return (
            <li key={dest.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={active ? 'true' : undefined}
                className={`group flex w-full items-center gap-2.5 rounded-2xl border px-2.5 py-2 text-left transition-all duration-300 ${
                  active
                    ? 'border-maroon-800/25 bg-maroon-800 text-cream-50 shadow-soft'
                    : 'border-transparent bg-white/70 text-ink-800 hover:border-ink-900/10 hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums ${
                    active
                      ? 'bg-gold-sheen text-ink-950'
                      : stop.role === 'final'
                        ? 'bg-maroon-800 text-cream-50'
                        : stop.role === 'start'
                          ? 'bg-cream-50 text-maroon-900 ring-1 ring-maroon-900/20'
                          : stop.role === 'darshan'
                            ? 'bg-teal-900 text-cream-50'
                            : 'bg-gold-100 text-gold-700'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold leading-tight">{dest.shortName}</span>
                  <span
                    className={`block truncate text-[10px] font-semibold uppercase tracking-[0.1em] ${
                      active ? 'text-cream-100/60' : 'text-ink-900/40'
                    }`}
                  >
                    {ROLE_TEXT[stop.role] || roleLabels[stop.role]}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default function TourExplorer({ tour }) {
  const [selected, setSelected] = useState(0)
  const panelRef = useRef(null)
  const isKashi = tour.slug === 'kashi-yatra'

  const items = useMemo(
    () => tour.stops.map((s, i) => ({ ...s, index: i, dest: getStopDestination(s) })),
    [tour],
  )
  const active = items[selected] || items[0]
  const dest = active.dest
  const credit = destinationCredits[dest.creditId]

  // Scroll the destination panel into view when a stop is chosen on small screens only.
  const selectStop = (index) => {
    setSelected(index)
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      window.setTimeout(() => {
        panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }, 60)
    }
  }

  // Keep the selection valid if the tour changes.
  useEffect(() => {
    setSelected(0)
  }, [tour.slug])

  const prev = () => setSelected((s) => (s - 1 + items.length) % items.length)
  const next = () => setSelected((s) => (s + 1) % items.length)

  const groups = isKashi
    ? kashiLegs.map((leg, li) => {
        const idx = items
          .map((item, i) => ({ item, i }))
          .filter(({ item }) => leg.roles.includes(item.role))
        return {
          title: `${String(li + 1).padStart(2, '0')} · ${leg.label}`,
          caption: leg.range,
          startIndex: idx[0]?.i ?? 0,
          stops: idx.map(({ item }) => item),
        }
      })
    : [
        {
          title: 'The route',
          caption: `${String(items.length).padStart(2, '0')} stops`,
          startIndex: 0,
          stops: items,
        },
      ]

  return (
    <div id="yatra-map" className="scroll-mt-28">
      <div className="grid gap-6 lg:grid-cols-[1.38fr_0.72fr] lg:items-start xl:grid-cols-[1.45fr_0.65fr]">
        {/* Map + steps */}
        <div>
          {isKashi ? (
            <KashiMap tour={tour} selected={selected} onSelect={selectStop} />
          ) : (
            <RouteMap tour={tour} selected={selected} onSelect={selectStop} />
          )}

          <div className="mt-5 rounded-[28px] border border-ink-900/[0.07] bg-cream-100/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-maroon-700">
                Stop sequence
              </p>
              <p className="text-[11px] text-ink-900/45">
                {isKashi
                  ? 'Outbound 01–08 · Kashi darshan 09–18 · Return 19–22'
                  : `${items.length} stops in travelling order`}
              </p>
            </div>
            <div
              className={`mt-4 grid gap-x-8 gap-y-6 ${
                isKashi ? 'xl:grid-cols-3' : 'sm:grid-cols-1 xl:grid-cols-1'
              }`}
            >
              {groups.map((group) => (
                <StepList
                  key={group.title}
                  title={group.title}
                  caption={group.caption}
                  stops={group.stops}
                  startIndex={group.startIndex}
                  selected={selected}
                  onSelect={selectStop}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Destination panel */}
        <aside ref={panelRef} className="lg:sticky lg:top-28" aria-live="polite">
          <article className="overflow-hidden rounded-[28px] border border-ink-900/[0.08] bg-white shadow-card">
            <div className="relative aspect-[4/3] overflow-hidden bg-maroon-950">
              <img
                key={dest.image}
                src={dest.image}
                alt={dest.imageAlt}
                width="1400"
                height="1050"
                loading="lazy"
                decoding="async"
                className="h-full w-full animate-fade object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/5 to-ink-950/25" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-950/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream-50 backdrop-blur-md">
                  Stop {String(active.index + 1).padStart(2, '0')} / {items.length}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ring-1 backdrop-blur-md ${
                    ROLE_BADGE[active.role] || ROLE_BADGE.intermediate
                  }`}
                >
                  <Stamp className="h-3 w-3" aria-hidden="true" />
                  {ROLE_TEXT[active.role] || roleLabels[active.role]}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-balance font-serif text-[30px] font-medium leading-[1.02] tracking-[-0.01em] text-ink-900">
                {dest.name}
              </h3>
              <p className="mt-2.5 flex items-start gap-2 text-[13px] font-semibold text-ink-900/55">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon-700" aria-hidden="true" />
                {dest.place}
              </p>
              <p className="mt-4 text-pretty text-[14px] leading-relaxed text-ink-900/70">{dest.description}</p>

              <div className="mt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">
                  Attractions & experiences
                </p>
                <ul className="mt-3 space-y-2">
                  {dest.experiences.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5 text-[13px] font-semibold text-ink-800">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-cream-50">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      {exp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink-900/[0.08] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-800 transition-colors hover:border-maroon-800 hover:bg-maroon-800 hover:text-cream-50"
                    aria-label="Previous stop"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-800 transition-colors hover:border-maroon-800 hover:bg-maroon-800 hover:text-cream-50"
                    aria-label="Next stop"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {credit && (
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-900/40 transition-colors hover:text-maroon-700"
                  >
                    Photo source
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>

          <div className="mt-4 rounded-3xl border border-maroon-800/10 bg-maroon-depth p-5 text-cream-50 shadow-soft">
            <p className="text-[10px] font-bold uppercase tracking-widest2 text-gold-400">
              Like this yatra?
            </p>
            <p className="mt-2 font-serif text-[24px] leading-tight">Let us plan it around your dates.</p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link to={`/trip-configurator?tour=${tour.slug}`} className="btn-gold btn-sm w-full">
                Plan this yatra
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={waLink(
                  `Namaste Sri Vijaya Durga Travels! I am interested in the ${tour.name} (${tour.stops.length} stops). Please share the travel plan, available dates and next steps.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light btn-sm w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
