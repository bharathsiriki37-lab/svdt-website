export default function StarRating({ value = 5, className = 'h-4 w-4', emptyClassName = 'text-ink-900/15' }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
          className={`${className} ${i < Math.round(value) ? 'text-gold-400' : emptyClassName}`}
        >
          <path d="M10 1.6l2.47 5.26 5.77.72-4.25 3.96 1.1 5.7L10 14.42l-5.09 2.82 1.1-5.7L1.76 7.58l5.77-.72L10 1.6Z" />
        </svg>
      ))}
    </span>
  )
}
