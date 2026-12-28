import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'

export default function TourCard({ tour, featured = false }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-ink-900/[0.07] bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
      <Link to={`/routes/${tour.slug}`} className="flex h-full flex-col" aria-label={`Explore ${tour.name}`}>
        <div className={`relative overflow-hidden bg-maroon-950 ${featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
          <img
            src={tour.image}
            alt={tour.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/20 bg-ink-950/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream-50 backdrop-blur-md">
            {tour.stops.length} sacred stops
          </span>
          {featured && (
            <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-gold-sheen px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-950 shadow-gold">
              Signature Yatra
            </span>
          )}
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-1.5 text-[12px] font-semibold text-cream-50/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-300" aria-hidden="true" />
            <span className="line-clamp-1">{tour.location}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-gold-600">{tour.eyebrow}</p>
          <h3
            className={`mt-2.5 text-balance font-medium leading-[1.06] tracking-[-0.01em] text-ink-900 ${
              featured ? 'text-[30px] sm:text-[34px]' : 'text-[27px] sm:text-[29px]'
            }`}
          >
            {tour.name}
          </h3>
          <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink-900/65">{tour.summary}</p>

          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between gap-4 border-t border-ink-900/[0.07] pt-5">
              <span className="link-arrow">
                Explore yatra
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900/35">
                Since 1995
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
