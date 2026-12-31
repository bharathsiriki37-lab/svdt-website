import { Link } from 'react-router-dom'

const sizes = {
  sm: 'h-9 sm:h-10',
  md: 'h-11 sm:h-12',
  lg: 'h-16 sm:h-20',
}

/**
 * Official SVDT logo supplied by the business in 2026, displayed as supplied.
 * Only surrounding white margin was trimmed for the web asset; it is never
 * redrawn, recoloured, filtered or stretched — only scaled proportionally
 * on a clean white plate.
 */
export default function Logo({ size = 'md', className = '', to = '/', onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-label="Sri Vijaya Durga Travels — home"
      className={`inline-flex shrink-0 items-center rounded-[14px] bg-white px-2 py-1.5 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 sm:px-2.5 ${className}`}
    >
      <img
        src="/images/brand/svdt-logo.png"
        alt="Sri Vijaya Durga Travels — official logo"
        width="891"
        height="752"
        loading="eager"
        decoding="async"
        className={`${sizes[size]} w-auto`}
      />
    </Link>
  )
}
