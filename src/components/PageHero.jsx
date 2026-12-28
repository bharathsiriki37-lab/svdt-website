import { CoachBlueprint } from './Icons'

export default function PageHero({ eyebrow, title, intro, image, imageAlt = '', children, align = 'left' }) {
  return (
    <section className="relative isolate overflow-hidden bg-maroon-950 text-cream-50">
      {image && (
        <div className="absolute inset-0 -z-10">
          <img src={image} alt={imageAlt} className="h-full w-full object-cover object-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-950 via-maroon-950/95 to-maroon-950/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/40" />
        </div>
      )}
      <div className="pattern-jaali pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
      <CoachBlueprint className="pointer-events-none absolute -bottom-8 right-[-180px] -z-10 w-[820px] max-w-none text-gold-300/[0.07]" />
      <div className="container-svdt relative pb-16 pt-[108px] sm:pb-20 sm:pt-[132px] lg:pb-24 lg:pt-[156px]">
        <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
          {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
          <h1 className="mt-5 text-balance text-[42px] font-medium leading-[0.98] tracking-[-0.015em] sm:text-[56px] lg:text-[68px]">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-cream-100/75 sm:text-base">
              {intro}
            </p>
          )}
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
    </section>
  )
}
