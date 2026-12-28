import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  MapPin,
  MessageSquareText,
  Navigation,
  Phone,
  Send,
  User,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { WhatsAppIcon } from '../components/Icons'
import { business } from '../data/business'
import { waLink } from '../lib/wa'
import { useSeo } from '../lib/seo'

const SUBJECTS = [
  'Pilgrimage tour enquiry',
  'Marriage transportation',
  'Group tour',
  'Luxury bus rental',
  'Customized travel package',
  'Something else',
]

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Sri Vijaya Durga Travels',
  url: 'https://www.srivijayadurgatravels.com/contact',
  mainEntity: { '@id': 'https://www.srivijayadurgatravels.com/#business' },
}

export default function Contact() {
  useSeo({
    title: 'Contact Us | Gokavaram Bus Stand, Rajamahendravaram | Sri Vijaya Durga Travels',
    description:
      'Reach Sri Vijaya Durga Travels at Shop No. 7, Municipal Shopping Complex, Gokavaram Bus Stand, Rajamahendravaram — call +91 70132 17789, message on WhatsApp, or send a travel enquiry. Google Maps directions included.',
    path: '/contact',
    jsonLd: contactJsonLd,
  })

  const [form, setForm] = useState({ name: '', phone: '', subject: SUBJECTS[0], message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setSent(false)
  }

  const message = useMemo(
    () =>
      [
        'Namaste Sri Vijaya Durga Travels! I would like to speak with your team.',
        '',
        `Subject: ${form.subject}`,
        `Name: ${form.name.trim() || 'Not shared'}`,
        `Phone: ${form.phone.trim() || 'Not shared'}`,
        '',
        'Message:',
        form.message.trim() || '—',
        '',
        'Please reply when convenient. I understand this is an enquiry, not a confirmed booking.',
      ].join('\n'),
    [form],
  )

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (!form.message.trim()) e.message = 'Please write a short message.'
    else if (form.message.trim().length < 8) e.message = 'Add a little more detail so we can help.'
    if (form.phone.trim() && !/^[0-9+\-\s()]{7,16}$/.test(form.phone.trim()))
      e.phone = 'Enter a valid phone number, or leave it blank.'
    return e
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact SVDT"
        title="Come to the bus stand, or simply message us."
        intro="Our desk is at Gokavaram Bus Stand in Rajamahendravaram. Call, WhatsApp or send the form below — a member of our team will reply personally."
        image="/images/fleet/bus-front-maroon.webp"
        imageAlt=""
      >
        <a href={`tel:${business.phonePrimary.tel}`} className="btn-gold btn-lg">
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call {business.phonePrimary.display}
        </a>
        <a
          href={waLink('Namaste Sri Vijaya Durga Travels! I would like to make an enquiry.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp btn-lg"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp us
        </a>
      </PageHero>

      {/* Contact cards */}
      <section className="bg-cream-50 py-14 sm:py-16">
        <div className="container-svdt">
          <div className="grid gap-5 lg:grid-cols-3">
            {/* Address */}
            <Reveal className="lg:col-span-1">
              <div className="flex h-full flex-col rounded-4xl border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-800 text-cream-50">
                  <MapPin className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-[28px] leading-tight text-ink-900">Visit our office</h2>
                <address className="mt-3 text-[15px] not-italic leading-relaxed text-ink-900/70">
                  {business.address.line1},<br />
                  {business.address.line2},<br />
                  {business.address.line3},<br />
                  {business.address.region} {business.address.postalCode}
                </address>
                <div className="mt-6 flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={business.googleMaps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-sm"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Get directions
                  </a>
                  <a
                    href={business.googleMaps.placeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark btn-sm"
                  >
                    Google listing
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Phones */}
            <Reveal delay={80}>
              <div className="flex h-full flex-col rounded-4xl border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-800 text-cream-50">
                  <Phone className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-[28px] leading-tight text-ink-900">Call or WhatsApp</h2>
                <ul className="mt-3 space-y-2.5">
                  {business.phones.map((p, i) => (
                    <li key={p.tel} className="flex items-center justify-between gap-3">
                      <a
                        href={`tel:${p.tel}`}
                        className="text-[17px] font-bold text-ink-900 transition-colors hover:text-maroon-700"
                      >
                        {p.display}
                      </a>
                      <span className="text-right text-[10px] font-bold uppercase tracking-[0.12em] text-ink-900/40">
                        {i === 0 ? 'Call + WhatsApp' : p.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={waLink('Namaste Sri Vijaya Durga Travels! I would like to make an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp btn-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-ink-900/45">
                  WhatsApp is the quickest way to reach us — send your dates, group size and destination in one
                  message and we will take it from there.
                </p>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal delay={160}>
              <div className="relative flex h-full flex-col overflow-hidden rounded-4xl bg-maroon-depth p-6 text-cream-50 shadow-card sm:p-7">
                <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative flex h-full flex-col">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/15 text-gold-300">
                    <Clock3 className="h-[22px] w-[22px]" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-serif text-[28px] leading-tight">Office hours</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-cream-100/75">
                    We have not published fixed counter hours online, because departure days and festival seasons
                    change them.
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-cream-100/75">
                    Call or WhatsApp us and we will confirm the best time to visit or to speak with someone at the
                    desk.
                  </p>
                  <a
                    href={`tel:${business.phonePrimary.tel}`}
                    className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-cream-50/25 px-5 py-2.5 text-sm font-bold text-cream-50 transition-colors hover:border-gold-300 hover:text-gold-200"
                  >
                    <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                    {business.phonePrimary.display}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="bg-cream-100 py-16 sm:py-20">
        <div className="container-svdt">
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-10">
            {/* Enquiry form */}
            <Reveal>
              <div className="rounded-[32px] border border-ink-900/[0.07] bg-white p-6 shadow-card sm:p-8 lg:p-10">
                <p className="eyebrow">Send an enquiry</p>
                <h2 className="mt-4 text-balance text-[34px] font-medium leading-[1.03] tracking-[-0.015em] text-ink-900 sm:text-[42px]">
                  Write to us on WhatsApp.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-900/65">
                  Fill in the form and we will compose a WhatsApp message for you — you can read and edit it
                  before sending. Nothing is submitted to a server or stored on this website.
                </p>

                <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Your name <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => set('name', e.target.value)}
                          placeholder="Your full name"
                          className={`field-input pl-10 ${errors.name ? 'border-maroon-500 ring-2 ring-maroon-500/15' : ''}`}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        />
                      </div>
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-semibold text-maroon-600">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="field-label">
                        Phone <span className="font-medium normal-case text-ink-900/40">(optional)</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-700"
                          aria-hidden="true"
                        />
                        <input
                          id="contact-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => set('phone', e.target.value)}
                          placeholder="+91"
                          className={`field-input pl-10 ${errors.phone ? 'border-maroon-500 ring-2 ring-maroon-500/15' : ''}`}
                          aria-invalid={Boolean(errors.phone)}
                        />
                      </div>
                      {errors.phone && <p className="mt-1.5 text-xs font-semibold text-maroon-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="field-label">
                      What is it about?
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => set('subject', e.target.value)}
                      className="field-input"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="field-label">
                      Your message <span className="text-maroon-600">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquareText
                        className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-maroon-700"
                        aria-hidden="true"
                      />
                      <textarea
                        id="contact-message"
                        rows="5"
                        value={form.message}
                        onChange={(e) => set('message', e.target.value)}
                        placeholder="Dates, destination, number of travellers, pickup point — whatever helps us help you."
                        className={`field-input resize-y pl-10 ${errors.message ? 'border-maroon-500 ring-2 ring-maroon-500/15' : ''}`}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      />
                    </div>
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-maroon-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button type="submit" className="btn-whatsapp btn-lg shrink-0 whitespace-nowrap">
                      <WhatsAppIcon className="h-5 w-5" />
                      Compose WhatsApp message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs leading-relaxed text-ink-900/45 sm:flex-1">
                      Opens WhatsApp on {business.phonePrimary.display}. Enquiry only — no booking is confirmed
                      until our team replies in writing.
                    </p>
                  </div>

                  {sent && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-2xl border border-[#1E8E5A]/25 bg-[#1E8E5A]/[0.07] p-4 text-sm text-ink-900/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E8E5A]" aria-hidden="true" />
                      <span>
                        WhatsApp should now be open with your message. If nothing opened,{' '}
                        <a
                          href={waLink(message)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-maroon-800 underline decoration-gold-500/60 underline-offset-2"
                        >
                          tap here to open the chat
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  {Object.keys(errors).length > 0 && (
                    <p role="alert" className="text-xs font-semibold text-maroon-600">
                      Please correct the highlighted fields and try again.
                    </p>
                  )}
                </form>

                <div className="mt-7 border-t border-ink-900/[0.08] pt-5">
                  <p className="text-xs leading-relaxed text-ink-900/50">
                    Prefer to plan a full journey first?{' '}
                    <Link
                      to="/trip-configurator"
                      className="font-bold text-maroon-800 underline decoration-gold-500/50 underline-offset-2"
                    >
                      Use the Trip Configurator
                    </Link>{' '}
                    to share your route, dates and group size in one go.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Map + details */}
            <Reveal delay={100} className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[32px] border border-ink-900/[0.07] bg-white shadow-card">
                <div className="relative aspect-[4/3] w-full bg-cream-200 sm:aspect-[16/11]">
                  <iframe
                    title="Sri Vijaya Durga Travels location on Google Maps — Gokavaram Bus Stand, Rajamahendravaram"
                    src={business.googleMaps.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest2 text-gold-600">
                      Find us at
                    </p>
                    <p className="mt-1.5 font-serif text-[24px] leading-tight text-ink-900">
                      Gokavaram Bus Stand, Rajamahendravaram
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60">
                      {business.address.line1}, {business.address.line2}, {business.address.line3} —{' '}
                      {business.address.postalCode}
                    </p>
                  </div>
                  <a
                    href={business.googleMaps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-sm shrink-0"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Navigate
                  </a>
                </div>
              </div>

              <div className="mt-5 rounded-3xl border border-gold-500/30 bg-gold-100/50 p-5 text-[13px] leading-relaxed text-ink-900/65">
                <p className="font-bold text-ink-900">Landmark</p>
                <p className="mt-1">
                  Look for Shop No. 7 inside the Municipal Shopping Complex at Gokavaram Bus Stand, Lakshmivarapu
                  Pet, Seshayya Metta. If you cannot find us, call and we will guide you in.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="bg-cream-50 pb-16 sm:pb-20">
        <div className="container-svdt">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Explore signature routes', to: '/routes', text: 'Five yatras, mapped stop by stop.' },
              { label: 'See our real buses', to: '/buses', text: 'Photographs from our own gallery.' },
              { label: 'Plan a journey', to: '/trip-configurator', text: 'A clear summary, sent on WhatsApp.' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between gap-4 rounded-3xl border border-ink-900/[0.07] bg-white px-5 py-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40"
              >
                <span>
                  <span className="block text-sm font-bold text-ink-900">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-ink-900/50">{item.text}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-maroon-700 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
