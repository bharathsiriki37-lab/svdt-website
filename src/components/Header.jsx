import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import { WhatsAppIcon } from './Icons'
import { business } from '../data/business'
import { defaultWaMessage, waLink } from '../lib/wa'

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Trip Configurator', to: '/trip-configurator' },
  { label: 'Our Buses', to: '/buses' },
  { label: 'Signature Routes', to: '/routes' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const linkClass = ({ isActive }) =>
    `relative inline-flex items-center py-2 text-[13px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
      isActive ? 'text-gold-300' : 'text-cream-100/75 hover:text-cream-50'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink-950/95 shadow-[0_18px_45px_-25px_rgba(0,0,0,0.85)] backdrop-blur-xl' : 'bg-ink-950/90 backdrop-blur-lg'
      }`}
    >
      <div className="container-svdt">
        <div className="flex h-[72px] items-center justify-between gap-4 sm:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-400 transition-all duration-300 ${
                        isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${business.phonePrimary.tel}`}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-cream-50 transition-colors hover:text-gold-300 xl:inline-flex"
              aria-label={`Call SVDT on ${business.phonePrimary.display}`}
            >
              <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span className="whitespace-nowrap">{business.phonePrimary.display}</span>
            </a>
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold btn-sm hidden sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/15 text-cream-50 transition-colors hover:border-gold-300/60 hover:text-gold-200 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" aria-hidden="true" />

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-ink-950/[0.985] pb-32 backdrop-blur-2xl transition-all duration-300 sm:top-20 lg:hidden ${
          open ? 'visible pointer-events-auto translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-3 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="pattern-jaali">
          <div className="container-svdt pb-10 pt-8">
            <p className="eyebrow eyebrow-light">Journey with us</p>
            <nav aria-label="Mobile" className="mt-6 flex flex-col">
              {navItems.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-white/[0.08] py-4 font-serif text-[28px] leading-none transition-colors ${
                      isActive ? 'text-gold-300' : 'text-cream-50 hover:text-gold-200'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[11px] font-bold tracking-widest2 text-gold-400/70">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp Enquiry
              </a>
              <a
                href={`tel:${business.phonePrimary.tel}`}
                tabIndex={open ? 0 : -1}
                className="btn-outline-light w-full"
              >
                <Phone className="h-4 w-4" />
                {business.phonePrimary.display}
              </a>
            </div>
            <div className="mt-7 space-y-1.5 text-sm text-cream-100/60">
              <p className="font-semibold text-cream-100/85">{business.name}</p>
              <p>{business.address.line1}</p>
              <p>
                {business.address.line2}, {business.address.line3} — {business.address.postalCode}
              </p>
              <p className="pt-2 text-xs uppercase tracking-widest2 text-gold-400/80">Serving travellers since 1995</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
