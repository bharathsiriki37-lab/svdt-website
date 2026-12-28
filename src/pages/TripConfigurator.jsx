import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Compass,
  MapPin,
  MessageSquareText,
  Route,
  Send,
  User,
  Users,
  Bus,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { WhatsAppIcon } from '../components/Icons'
import { tours } from '../data/tours'
import { business } from '../data/business'
import { formatDate, todayIso, waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const PURPOSES = [
  'Pilgrimage tour',
  'Marriage transportation',
  'Group tour',
  'Luxury bus rental',
  'Customized travel package',
  'Other',
]

const BUS_PREFERENCES = [
  'No preference — suggest the best coach',
  '2+2 Seater (Non-A/C)',
  '2+2 Push-back (Non-A/C)',
  'Sleeper coach (request)',
  'A/C coach (request)',
]

const STEP_LABELS = ['Journey', 'Dates & group', 'Review & send']

const labelOf = (slug) => {
  const tour = tours.find((t) => t.slug === slug)
  if (!tour) return ''
  const stops = tour.stops.length
  return `${tour.name} · ${stops}-stop circuit from Rajamahendravaram`
}

const initialForm = (tourSlugParam, purposeParam) => {
  const tour = tours.find((t) => t.slug === tourSlugParam)
  return {
    tourSlug: tour ? tour.slug : '',
    startLocation: 'Rajamahendravaram, Andhra Pradesh',
    destination: tour ? `${tour.name} — ${tour.location}` : '',
    purpose: purposeParam && PURPOSES.includes(purposeParam) ? purposeParam : tour ? 'Pilgrimage tour' : '',
    travelDate: '',
    returnDate: '',
    days: '',
    passengers: '',
    busPreference: BUS_PREFERENCES[0],
    requirements: '',
    name: '',
  }
}

function buildMessage(form) {
  const lines = [
    'Namaste Sri Vijaya Durga Travels! I would like to plan a journey.',
    '',
    '— JOURNEY —',
    `Starting location: ${form.startLocation.trim()}`,
    `Destination: ${form.destination.trim()}`,
  ]
  if (form.tourSlug) lines.push(`Signature route: ${labelOf(form.tourSlug)}`)
  lines.push(
    `Travel purpose: ${form.purpose}`,
    '',
    '— DATES & GROUP —',
    `Travel date: ${formatDate(form.travelDate)}`,
    `Return date: ${form.returnDate ? formatDate(form.returnDate) : 'Not needed / open — please suggest'}`,
    `Number of days: ${form.days ? `${form.days} ${Number(form.days) === 1 ? 'day' : 'days'}` : 'Not sure — please suggest'}`,
    `Passengers: ${form.passengers}`,
    `Bus preference: ${form.busPreference}`,
    '',
    '— ADDITIONAL REQUIREMENTS —',
    form.requirements.trim() || 'None mentioned',
  )
  if (form.name.trim()) {
    lines.push('', '— CONTACT —', `Name: ${form.name.trim()}`)
  }
  lines.push(
    '',
    'Please share availability, the coach you would suggest, the fare and the next steps. I understand this enquiry does not confirm a booking.',
  )
  return lines.join('\n')
}

function SummaryBlock({ form }) {
  const rows = [
    { label: 'Starting location', value: form.startLocation || 'Not set yet' },
    { label: 'Destination', value: form.destination || 'Not set yet' },
    ...(form.tourSlug ? [{ label: 'Signature route', value: labelOf(form.tourSlug) }] : []),
    { label: 'Travel purpose', value: form.purpose || 'Not set yet' },
    { label: 'Travel date', value: form.travelDate ? formatDate(form.travelDate) : 'Not set yet' },
    {
      label: 'Return date',
      value: form.returnDate ? formatDate(form.returnDate) : 'Not set / open',
    },
    { label: 'Days', value: form.days ? `${form.days}` : 'Not set — please suggest' },
    { label: 'Passengers', value: form.passengers ? `${form.passengers}` : 'Not set yet' },
    { label: 'Bus preference', value: form.busPreference || 'Not set yet' },
    { label: 'Additional requirements', value: form.requirements.trim() || 'None mentioned' },
    ...(form.name.trim() ? [{ label: 'Your name', value: form.name.trim() }] : []),
  ]

  return (
    <dl className="space-y-3.5">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[128px_1fr] gap-3 text-sm">
          <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-900/45">
            {row.label}
          </dt>
          <dd className="whitespace-pre-line break-words font-semibold text-ink-900">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function TripConfigurator() {
  useSeo({
    title: 'Trip Configurator | Plan Your Journey on WhatsApp | Sri Vijaya Durga Travels',
    description:
      'Tell us your starting location, destination, dates, group size and coach preference. Review your journey summary, then send it to Sri Vijaya Durga Travels on WhatsApp for a personal plan and written confirmation.',
    path: '/trip-configurator',
  })

  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(() =>
    initialForm(searchParams.get('tour'), searchParams.get('purpose')),
  )
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [tried, setTried] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (tried) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = (targetStep, data = form) => {
    const e = {}
    const today = todayIso()
    if (targetStep >= 0) {
      if (!data.startLocation.trim()) e.startLocation = 'Tell us where the journey starts.'
      if (!data.destination.trim()) e.destination = 'Where would you like to go?'
      if (!data.purpose) e.purpose = 'Choose the purpose of this journey.'
    }
    if (targetStep >= 1) {
      if (!data.travelDate) e.travelDate = 'Choose your travel date.'
      else if (data.travelDate < today) e.travelDate = 'Please choose today or a later date.'
      if (data.returnDate && data.travelDate && data.returnDate < data.travelDate)
        e.returnDate = 'The return date cannot be before the travel date.'
      if (!data.passengers) e.passengers = 'Enter the number of passengers.'
      else if (Number(data.passengers) < 1 || !Number.isFinite(Number(data.passengers)))
        e.passengers = 'Passengers must be at least 1.'
      else if (Number(data.passengers) > 120) e.passengers = 'For more than 120 travellers, message us directly.'
      if (data.days && (Number(data.days) < 1 || Number(data.days) > 90))
        e.days = 'Enter days between 1 and 90, or leave blank.'
    }
    return e
  }

  const goNext = () => {
    setTried(true)
    const e = validate(step)
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStep((s) => Math.min(s + 1, 2))
    setCopied(false)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pickTour = (slug) => {
    if (form.tourSlug === slug) {
      setForm((prev) => ({ ...prev, tourSlug: '', destination: '' }))
      return
    }
    const tour = tours.find((t) => t.slug === slug)
    if (!tour) return
    setForm((prev) => ({
      ...prev,
      tourSlug: tour.slug,
      destination: `${tour.name} — ${tour.location}`,
      purpose: 'Pilgrimage tour',
    }))
    setErrors((prev) => ({ ...prev, destination: undefined, purpose: undefined }))
  }

  const message = useMemo(() => buildMessage(form), [form])
  const allErrors = useMemo(() => validate(2), [form])
  const canSend = Object.keys(allErrors).length === 0
  const whatsappHref = canSend ? waLink(message) : '#'

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const err = (key) => (errors[key] ? <p className="mt-1.5 text-xs font-semibold text-maroon-600">{errors[key]}</p> : null)
  const invalid = (key) => (errors[key] ? 'border-maroon-500 ring-2 ring-maroon-500/15' : '')

  return (
    <>
      <PageHero
        eyebrow="Plan with us"
        title="Shape your journey, then send it on WhatsApp."
        intro="Answer a few simple questions about where you are going, when and with how many people. Nothing is booked here — we turn your answers into a clear enquiry for our team."
        image="/images/fleet/bus-front-maroon.webp"
        imageAlt=""
      >
        <a href="#configurator" className="btn-gold btn-lg">
          Start planning
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={waLink('Namaste Sri Vijaya Durga Travels! I would like help planning a journey.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-light btn-lg"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Or just message us
        </a>
      </PageHero>

      <section id="configurator" className="scroll-mt-24 bg-cream-50 py-14 sm:py-20">
        <div className="container-svdt">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
            {/* ————— Form card ————— */}
            <div className="rounded-[32px] border border-ink-900/[0.07] bg-white p-5 shadow-card sm:p-8 lg:p-10">
              {/* Stepper */}
              <ol className="flex items-center gap-2 sm:gap-3" aria-label="Configurator steps">
                {STEP_LABELS.map((label, i) => {
                  const done = i < step
                  const active = i === step
                  return (
                    <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (i < step) setStep(i)
                        }}
                        className={`flex min-w-0 items-center gap-2.5 text-left ${i < step ? 'cursor-pointer' : 'cursor-default'}`}
                        aria-current={active ? 'step' : undefined}
                        disabled={i >= step}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold transition-colors ${
                            done
                              ? 'bg-maroon-800 text-cream-50'
                              : active
                                ? 'bg-gold-sheen text-ink-950 shadow-gold'
                                : 'border border-ink-900/15 bg-cream-50 text-ink-900/40'
                          }`}
                        >
                          {done ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                        </span>
                        <span
                          className={`hidden truncate text-[12px] font-bold sm:block ${
                            active ? 'text-ink-900' : done ? 'text-maroon-800' : 'text-ink-900/40'
                          }`}
                        >
                          {label}
                        </span>
                      </button>
                      {i < STEP_LABELS.length - 1 && (
                        <span
                          className={`h-px flex-1 ${i < step ? 'bg-maroon-700' : 'bg-ink-900/10'}`}
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  )
                })}
              </ol>

              <div className="mt-8">
                <p className="text-[11px] font-bold uppercase tracking-widest2 text-gold-600">
                  Step {step + 1} of 3
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.05] tracking-[-0.01em] text-ink-900 sm:text-[38px]">
                  {step === 0 && 'Where are you going?'}
                  {step === 1 && 'When, and with whom?'}
                  {step === 2 && 'Review your journey summary.'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-900/60">
                  {step === 0 &&
                    'Start from our home city or anywhere else. Pick one of our signature yatras to prefill the destination, or type your own.'}
                  {step === 1 &&
                    'Dates help us plan darshan days, rest breaks and the right coach. If you are flexible, leave return date or days blank and we will suggest a plan.'}
                  {step === 2 &&
                    'Check every detail below. When you tap the WhatsApp button, this summary is written into a message to our Rajamahendravaram team.'}
                </p>
              </div>

              {/* ————— STEP 1 ————— */}
              {step === 0 && (
                <div className="mt-8 space-y-7">
                  <div>
                    <h3 className="font-serif text-[22px] text-ink-900">Start with a signature yatra</h3>
                    <p className="mt-1 text-xs text-ink-900/50">
                      Optional — tap to prefill the destination and travel purpose.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tours.map((tour) => {
                        const active = form.tourSlug === tour.slug
                        return (
                          <button
                            key={tour.slug}
                            type="button"
                            onClick={() => pickTour(tour.slug)}
                            aria-pressed={active}
                            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-300 ${
                              active
                                ? 'border-maroon-800 bg-maroon-800 text-cream-50 shadow-soft'
                                : 'border-ink-900/12 bg-cream-50 text-ink-800 hover:border-maroon-700/40 hover:bg-cream-100'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                            {tour.cardTitle}
                            <span className={`text-[10px] font-semibold ${active ? 'text-gold-200' : 'text-ink-900/40'}`}>
                              {tour.stops.length} stops
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="startLocation" className="field-label">
                        Starting location <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="startLocation"
                          type="text"
                          value={form.startLocation}
                          onChange={(e) => set('startLocation', e.target.value)}
                          placeholder="City, town or pickup point"
                          autoComplete="address-level2"
                          className={`field-input pl-10 ${invalid('startLocation')}`}
                          aria-invalid={Boolean(errors.startLocation)}
                        />
                      </div>
                      {err('startLocation')}
                      <p className="field-help">Default: our home desk at Gokavaram Bus Stand, Rajamahendravaram.</p>
                    </div>

                    <div>
                      <label htmlFor="destination" className="field-label">
                        Destination <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <Compass
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="destination"
                          type="text"
                          list="svdt-destinations"
                          value={form.destination}
                          onChange={(e) => {
                            set('destination', e.target.value)
                            if (form.tourSlug) set('tourSlug', '')
                          }}
                          placeholder="Temple town, city or custom itinerary"
                          className={`field-input pl-10 ${invalid('destination')}`}
                          aria-invalid={Boolean(errors.destination)}
                        />
                        <datalist id="svdt-destinations">
                          {tours.map((t) => (
                            <option key={t.slug} value={`${t.name} — ${t.location}`} />
                          ))}
                        </datalist>
                      </div>
                      {err('destination')}
                      <p className="field-help">A single place, a circuit, or a list — tell us in the notes at the end.</p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="purpose" className="field-label">
                      Travel purpose <span className="text-maroon-600">*</span>
                    </label>
                    <select
                      id="purpose"
                      value={form.purpose}
                      onChange={(e) => set('purpose', e.target.value)}
                      className={`field-input ${invalid('purpose')}`}
                      aria-invalid={Boolean(errors.purpose)}
                    >
                      <option value="">Choose the purpose of this journey</option>
                      {PURPOSES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {err('purpose')}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {PURPOSES.slice(0, 5).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            set('purpose', p)
                            setErrors((prev) => ({ ...prev, purpose: undefined }))
                          }}
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                            form.purpose === p
                              ? 'border-maroon-800 bg-maroon-800 text-cream-50'
                              : 'border-ink-900/10 bg-cream-50 text-ink-900/65 hover:border-maroon-700/40'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ————— STEP 2 ————— */}
              {step === 1 && (
                <div className="mt-8 space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="travelDate" className="field-label">
                        Travel date <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <CalendarDays
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="travelDate"
                          type="date"
                          min={todayIso()}
                          value={form.travelDate}
                          onChange={(e) => set('travelDate', e.target.value)}
                          className={`field-input pl-10 ${invalid('travelDate')}`}
                          aria-invalid={Boolean(errors.travelDate)}
                        />
                      </div>
                      {err('travelDate')}
                    </div>
                    <div>
                      <label htmlFor="returnDate" className="field-label">
                        Return date <span className="font-medium normal-case text-ink-900/40">(optional)</span>
                      </label>
                      <div className="relative">
                        <CalendarDays
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="returnDate"
                          type="date"
                          min={form.travelDate || todayIso()}
                          value={form.returnDate}
                          onChange={(e) => set('returnDate', e.target.value)}
                          className={`field-input pl-10 ${invalid('returnDate')}`}
                          aria-invalid={Boolean(errors.returnDate)}
                        />
                      </div>
                      {err('returnDate')}
                      <p className="field-help">Leave blank for a one-way trip or if your dates are open.</p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="passengers" className="field-label">
                        Passengers <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <Users
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="passengers"
                          type="number"
                          inputMode="numeric"
                          min="1"
                          max="120"
                          value={form.passengers}
                          onChange={(e) => set('passengers', e.target.value)}
                          placeholder="e.g. 40"
                          className={`field-input pl-10 ${invalid('passengers')}`}
                          aria-invalid={Boolean(errors.passengers)}
                        />
                      </div>
                      {err('passengers')}
                    </div>
                    <div>
                      <label htmlFor="days" className="field-label">
                        Days <span className="font-medium normal-case text-ink-900/40">(optional)</span>
                      </label>
                      <input
                        id="days"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="90"
                        value={form.days}
                        onChange={(e) => set('days', e.target.value)}
                        placeholder="e.g. 7"
                        className={`field-input ${invalid('days')}`}
                        aria-invalid={Boolean(errors.days)}
                      />
                      {err('days')}
                      <p className="field-help">Total days including travel, if you have a number in mind.</p>
                    </div>
                    <div>
                      <label htmlFor="busPreference" className="field-label">
                        Bus preference
                      </label>
                      <select
                        id="busPreference"
                        value={form.busPreference}
                        onChange={(e) => set('busPreference', e.target.value)}
                        className="field-input"
                      >
                        {BUS_PREFERENCES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      <p className="field-help">A request, not a confirmed allocation — we match the actual coach to your group.</p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-gold-500/25 bg-gold-100/40 p-5">
                    <p className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-900/70">
                      <Bus className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" aria-hidden="true" />
                      <span>
                        Our public coach types are Non-A/C 2+2 seater and 2+2 push-back. Sleeper and A/C
                        requests are checked against the vehicle available for your dates — the exact
                        coach, layout and amenities are confirmed in writing before you travel.
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* ————— STEP 3 ————— */}
              {step === 2 && (
                <div className="mt-8 space-y-6">
                  <div className="rounded-3xl border border-ink-900/[0.08] bg-cream-50 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-[24px] text-ink-900">Your journey summary</h3>
                      <button type="button" onClick={() => setStep(0)} className="link-arrow text-xs">
                        Edit details
                      </button>
                    </div>
                    <div className="mt-5">
                      <SummaryBlock form={form} />
                    </div>
                    <div className="mt-5 flex items-start gap-2.5 border-t border-ink-900/[0.08] pt-4 text-xs leading-relaxed text-ink-900/55">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8E5A]" aria-hidden="true" />
                      <span>
                        Your summary is complete. Sending it opens WhatsApp with every detail already
                        written out — you can still edit the message before sending.
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requirements" className="field-label">
                      Additional requirements
                    </label>
                    <div className="relative">
                      <MessageSquareText
                        className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-maroon-700"
                        aria-hidden="true"
                      />
                      <textarea
                        id="requirements"
                        rows="4"
                        value={form.requirements}
                        onChange={(e) => set('requirements', e.target.value)}
                        placeholder="Darshan priorities, pickup points, senior travellers, luggage, wedding timings, add-ons you have in mind…"
                        className="field-input resize-y pl-10"
                      />
                    </div>
                    <p className="field-help">Optional, but the more we know, the better the plan.</p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">
                        Your name <span className="font-medium normal-case text-ink-900/40">(optional)</span>
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => set('name', e.target.value)}
                          placeholder="So we know who we are speaking with"
                          className="field-input pl-10"
                        />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-ink-900/[0.08] bg-white px-4 py-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-900/40">
                        We reply from
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink-900">{business.phonePrimary.display}</p>
                      <p className="mt-0.5 text-xs text-ink-900/50">
                        Direct WhatsApp line · {business.address.line3}
                      </p>
                    </div>
                  </div>

                  {/* WhatsApp send */}
                  {canSend ? (
                    <div className="rounded-3xl border border-[#1E8E5A]/25 bg-[#1E8E5A]/[0.06] p-5 sm:p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-serif text-[24px] leading-tight text-ink-900">Ready to send?</p>
                          <p className="mt-1 text-sm text-ink-900/60">
                            WhatsApp opens on {business.phonePrimary.display} with your summary.
                          </p>
                        </div>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp btn-lg shrink-0"
                          data-testid="configurator-whatsapp"
                        >
                          <WhatsAppIcon className="h-5 w-5" />
                          Send enquiry on WhatsApp
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <button
                          type="button"
                          onClick={copyMessage}
                          className="link-arrow text-xs"
                        >
                          <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                          {copied ? 'Summary copied' : 'Copy summary text instead'}
                        </button>
                        <span className="text-xs text-ink-900/45">
                          Enquiry only — no booking, payment or fare is committed here.
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-maroon-500/25 bg-maroon-500/[0.06] p-5 text-sm text-maroon-800">
                      <p className="font-bold">A few details still need attention.</p>
                      <p className="mt-1 text-maroon-800/75">
                        Go back to the previous steps and complete the highlighted fields — the WhatsApp
                        button unlocks once the summary is complete.
                      </p>
                      <button type="button" onClick={() => setStep(0)} className="btn-primary btn-sm mt-4">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Go to journey details
                      </button>
                    </div>
                  )}

                  <details className="rounded-2xl border border-ink-900/[0.08] bg-white px-4 py-3">
                    <summary className="cursor-pointer text-xs font-bold text-ink-900/60">
                      Preview the WhatsApp message
                    </summary>
                    <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-cream-50 p-4 font-sans text-xs leading-relaxed text-ink-900/70">
                      {message}
                    </pre>
                  </details>
                </div>
              )}

              {/* Navigation buttons */}
              {step < 2 && (
                <div className="mt-9 flex flex-col-reverse gap-3 border-t border-ink-900/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step === 0 ? (
                    <Link to="/routes" className="btn-outline-dark">
                      Browse signature routes
                    </Link>
                  ) : (
                    <button type="button" onClick={goBack} className="btn-outline-dark">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>
                  )}
                  <button type="button" onClick={goNext} className="btn-primary btn-lg">
                    {step === 0 ? 'Continue to dates & group' : 'Review my enquiry'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              {step === 2 && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink-900/[0.08] pt-6">
                  <button type="button" onClick={goBack} className="btn-outline-dark">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to dates & group
                  </button>
                  <button type="button" onClick={() => setStep(0)} className="link-arrow text-xs">
                    Start over with journey details
                  </button>
                </div>
              )}

              {tried && Object.keys(errors).some((k) => errors[k]) && (
                <p className="mt-4 text-xs font-semibold text-maroon-600" role="alert">
                  Please complete the highlighted fields to continue.
                </p>
              )}
            </div>

            {/* ————— Live summary sidebar ————— */}
            <aside className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[32px] bg-maroon-depth p-6 text-cream-50 shadow-card sm:p-8">
                <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative">
                  <p className="eyebrow eyebrow-light">Live summary</p>
                  <h2 className="mt-3 font-serif text-[30px] leading-tight">Your journey so far</h2>
                  <p className="mt-2 text-sm text-cream-100/60">
                    Updates as you fill in each step. Nothing is sent until you tap the WhatsApp button.
                  </p>

                  <div className="mt-6 rounded-2xl bg-cream-50 p-5 text-ink-900">
                    <SummaryBlock form={form} />
                  </div>

                  <ul className="mt-6 space-y-2.5 text-[13px] text-cream-100/70">
                    {[
                      'No payment is taken on this website',
                      'No availability or fare is promised automatically',
                      'Our team confirms everything in writing on WhatsApp',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest2 text-gold-400/85">
                      Prefer to talk?
                    </p>
                    <a
                      href={`tel:${business.phonePrimary.tel}`}
                      className="mt-2 block font-serif text-[26px] text-cream-50 transition-colors hover:text-gold-200"
                    >
                      {business.phonePrimary.display}
                    </a>
                    <p className="mt-1 text-xs text-cream-100/55">
                      Call or WhatsApp — we will confirm the best time to talk.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-3xl border border-ink-900/[0.08] bg-cream-100 p-5 text-xs leading-relaxed text-ink-900/60">
                <Route className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" aria-hidden="true" />
                <span>
                  Planning the Kashi Yatra? Explore the full{' '}
                  <Link to="/routes/kashi-yatra" className="font-bold text-maroon-800 underline decoration-gold-500/60 underline-offset-2">
                    22-stop interactive map
                  </Link>{' '}
                  before you send your enquiry.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
