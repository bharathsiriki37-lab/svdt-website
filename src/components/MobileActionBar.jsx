import { Link } from 'react-router-dom'
import { FileText, Phone } from 'lucide-react'
import { WhatsAppIcon } from './Icons'
import { business } from '../data/business'
import { defaultWaMessage, waLink } from '../lib/wa'

export default function MobileActionBar() {
  return (
    <div
      data-testid="mobile-action-bar"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink-950/95 px-3 pt-2.5 shadow-[0_-18px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${business.phonePrimary.tel}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-cream-50/20 px-2 py-3 text-[12px] font-bold text-cream-50 transition-colors active:bg-white/10"
          aria-label={`Call SVDT on ${business.phonePrimary.display}`}
        >
          <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
          Call
        </a>
        <a
          href={waLink(defaultWaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1E8E5A] px-2 py-3 text-[12px] font-bold text-white transition-colors active:bg-[#197A4D]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          to="/trip-configurator"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-sheen px-2 py-3 text-[12px] font-bold text-ink-950 transition-all active:brightness-95"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Get Quote
        </Link>
      </div>
    </div>
  )
}
