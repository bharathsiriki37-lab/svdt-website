import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { CoachBlueprint, WhatsAppIcon } from './Icons'
import { business } from '../data/business'
import { defaultWaMessage, waLink } from '../lib/wa'

export default function CTASection({
  eyebrow = 'Plan your journey',
  title = 'Tell us where your journey begins.',
  text = 'Share your dates, your group and the places on your heart. A real person from our Rajamahendravaram team will reply with a clear, personal plan — no automated bookings, no guesswork.',
  waMessage = defaultWaMessage,
  showConfigurator = true,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon-depth text-cream-50">
      <div className="pattern-arches pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <CoachBlueprint className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 w-[1050px] max-w-none -translate-x-1/2 text-gold-200/[0.07]" />
      <div className="container-svdt relative py-20 text-center sm:py-24 lg:py-28">
        <p className="eyebrow eyebrow-light eyebrow-plain justify-center">{eyebrow}</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-balance text-[38px] font-medium leading-[1.02] tracking-[-0.015em] sm:text-[50px] lg:text-[60px]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-cream-100/75 sm:text-base">
          {text}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-gold btn-lg">
            <WhatsAppIcon className="h-5 w-5" />
            Plan on WhatsApp
          </a>
          {showConfigurator && (
            <Link to="/trip-configurator" className="btn-outline-light btn-lg">
              Open Trip Configurator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-cream-100/65">
          <a
            href={`tel:${business.phonePrimary.tel}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-gold-200"
          >
            <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
            {business.phonePrimary.display}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-gold-400/60 sm:block" aria-hidden="true" />
          <span>Reply from our team, not a bot</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold-400/60 sm:block" aria-hidden="true" />
          <span>Enquiry only — nothing is charged online</span>
        </div>
      </div>
    </section>
  )
}
