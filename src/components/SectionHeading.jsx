export default function SectionHeading({ eyebrow, title, intro, align = 'left', light = false, action = null, className = '' }) {
  const centered = align === 'center'
  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-3xl' : 'max-w-2xl'}>
        {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</p>}
        <h2
          className={`mt-4 text-balance text-[36px] font-medium leading-[1.02] tracking-[-0.015em] sm:text-[46px] lg:text-[54px] ${
            light ? 'text-cream-50' : 'text-ink-900'
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`mt-5 text-pretty text-[15px] leading-relaxed sm:text-base ${
              light ? 'text-cream-100/70' : 'text-ink-900/65'
            }`}
          >
            {intro}
          </p>
        )}
      </div>
      {action && <div className={`shrink-0 ${centered ? 'mt-2' : ''}`}>{action}</div>}
    </div>
  )
}
