import { Link } from 'react-router-dom'

const sizes = {
  sm: 'h-8',
  md: 'h-8 sm:h-9',
  lg: 'h-10 sm:h-12',
}

/**
 * Official SVDT logo, used as supplied by the business (archived from the
 * operator's earlier official website). It is never redrawn, filtered or
 * stretched — only scaled proportionally on a clean cream plate.
 */
export default function Logo({ size = 'md', className = '', to = '/', onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-label="Sri Vijaya Durga Travels — home"
      className={`inline-flex shrink-0 items-center rounded-[14px] bg-cream-50 px-3 py-2 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      <img
        src="/images/brand/svdt-logo.png"
        alt="Sri Vijaya Durga Travels — official logo"
        width="365"
        height="88"
        loading="eager"
        decoding="async"
        className={`${sizes[size]} w-auto`}
      />
    </Link>
  )
}
