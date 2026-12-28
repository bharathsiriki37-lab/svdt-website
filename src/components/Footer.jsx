import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { CoachBlueprint, StarIcon, WhatsAppIcon } from './Icons'
import { business } from '../data/business'
import { tours } from '../data/tours'
import { defaultWaMessage, waLink } from '../lib/wa'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-cream-100">
      <CoachBlueprint className="pointer-events-none absolute -right-24 bottom-0 w-[900px] max-w-none text-gold-300/[0.055]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
      <div className="container-svdt relative pb-28 pt-16 md:pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.7fr_1fr_1.1fr] lg:gap-10">
          <div>
            <Logo size="lg" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream-100/65">
              A family-run travel house from Rajamahendravaram, planning sacred yatras, wedding
              transport and group journeys with care since 1995.
            </p>
            <a
              href={business.rating.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-gold-400/40"
            >
              <span className="flex items-center gap-0.5 text-gold-300" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </span>
              <span className="text-sm font-bold text-cream-50">5.0</span>
              <span className="text-xs text-cream-100/60">· 26 Google reviews</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest2 text-gold-400">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Trip Configurator', to: '/trip-configurator' },
                { label: 'Our Buses', to: '/buses' },
                { label: 'Signature Routes', to: '/routes' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-cream-100/65 transition-colors hover:text-gold-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest2 text-gold-400">
              Signature Yatras
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {tours.map((tour) => (
                <li key={tour.slug}>
                  <Link
                    to={`/routes/${tour.slug}`}
                    className="text-cream-100/65 transition-colors hover:text-gold-200"
                  >
                    {tour.cardTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest2 text-gold-400">
              Visit or call
            </h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-cream-100/65">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>
                  {business.address.line1},<br />
                  {business.address.line2},<br />
                  {business.address.line3} — {business.address.postalCode}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span className="space-y-1">
                  {business.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="block transition-colors hover:text-gold-200">
                      {p.display}
                    </a>
                  ))}
                </span>
              </p>
            </address>
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp btn-sm mt-6"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Message us on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-white/[0.08] bg-white/[0.03] px-5 py-5 text-xs leading-relaxed text-cream-100/50 sm:px-6">
          <p>
            <span className="font-semibold text-cream-100/75">A note on bookings:</span> this website
            is an enquiry platform. Fares, availability, vehicle allocation and darshan arrangements
            are confirmed personally by Sri Vijaya Durga Travels on WhatsApp or phone — never
            automatically, and never before you receive a written confirmation from our team.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-xs text-cream-100/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} Sri Vijaya Durga Travels. Established 1995 · Rajamahendravaram, Andhra Pradesh.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/photo-credits" className="transition-colors hover:text-gold-200">
              Photo credits & sources
            </Link>
            <a
              href={business.googleMaps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold-200"
            >
              Google Business Profile
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
