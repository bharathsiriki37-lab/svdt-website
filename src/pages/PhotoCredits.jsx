import { ExternalLink, Image as ImageIcon, Info, Map } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { brandCredits, destinationCreditList } from '../data/credits'
import { useSeo } from '../lib/seo'

export default function PhotoCredits() {
  useSeo({
    title: 'Photo Credits & Sources | Sri Vijaya Durga Travels',
    description:
      'Sources and attribution for the photographs, official SVDT logo, coach gallery images and base map used on the Sri Vijaya Durga Travels website, including Wikimedia Commons file links.',
    path: '/photo-credits',
  })

  return (
    <>
      <PageHero
        eyebrow="Credits & sources"
        title="Where every image comes from."
        intro="We believe a travel website should be as honest about its pictures as it is about its journeys. Here is the source of every photograph, logo and map used on this site."
      />

      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="container-svdt">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-start lg:gap-10">
            <div className="space-y-8">
              {/* Destination photos */}
              <Reveal>
                <div className="overflow-hidden rounded-[32px] border border-ink-900/[0.07] bg-white shadow-soft">
                  <div className="flex items-start gap-4 border-b border-ink-900/[0.07] bg-cream-100/60 p-6 sm:p-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon-800 text-cream-50">
                      <ImageIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-serif text-[28px] leading-tight text-ink-900">
                        Destination photographs
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60">
                        {destinationCreditList.length} authentic photographs — sourced from Wikimedia Commons and,
                        for one temple, its official website — with one unique image per destination, resized and
                        converted to WebP without changing the scene. No temple or destination image was generated
                        by AI.
                      </p>
                    </div>
                  </div>
                  <ul className="divide-y divide-ink-900/[0.06]">
                    {destinationCreditList.map((c) => (
                      <li key={c.id} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:px-7">
                        <div className="min-w-0">
                          <p className="text-sm font-bold leading-snug text-ink-900">{c.usedFor}</p>
                          <p className="mt-1 break-words text-xs leading-relaxed text-ink-900/50">
                            {c.fileLabel}: <span className="font-medium text-ink-900/65">{c.file}</span>
                          </p>
                          {c.note && (
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-900/50">{c.note}</p>
                          )}
                        </div>
                        <a
                          href={c.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-ink-900/10 bg-cream-50 px-3 py-1.5 text-[11px] font-bold text-maroon-800 transition-colors hover:border-gold-500/50"
                        >
                          {c.linkLabel}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-ink-900/[0.07] bg-cream-100/50 px-6 py-4 text-xs leading-relaxed text-ink-900/55 sm:px-7">
                    Each Commons file page lists the photographer, licence and attribution terms; photographs are
                    used under the licence shown there. The one non-Commons temple photograph is credited to its
                    official web source. Verify and retain the required attribution or permission before a public
                    launch.
                  </div>
                </div>
              </Reveal>

              {/* Brand & fleet */}
              <Reveal>
                <div className="overflow-hidden rounded-[32px] border border-ink-900/[0.07] bg-white shadow-soft">
                  <div className="border-b border-ink-900/[0.07] bg-cream-100/60 p-6 sm:p-7">
                    <h2 className="font-serif text-[28px] leading-tight text-ink-900">
                      Official logo, favicon & coach photographs
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60">
                      Operator-published brand and fleet assets — reproduced as supplied, never generated or
                      substituted.
                    </p>
                  </div>
                  <ul className="divide-y divide-ink-900/[0.06]">
                    {brandCredits.map((c) => (
                      <li key={c.id} className="p-6 sm:p-7">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                          <div>
                            <p className="text-sm font-bold text-ink-900">{c.title}</p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-ink-900/40">
                              Used for: {c.usedFor}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-ink-900/65">{c.note}</p>
                          </div>
                          {c.sourceUrl && (
                            <a
                              href={c.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-ink-900/10 bg-cream-50 px-3 py-1.5 text-[11px] font-bold text-maroon-800 transition-colors hover:border-gold-500/50"
                            >
                              Source
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Sidebar notes */}
            <div className="space-y-5 lg:sticky lg:top-28">
              <Reveal delay={80}>
                <div className="rounded-[32px] bg-maroon-depth p-6 text-cream-50 shadow-card sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-500/15 text-gold-300">
                    <Map className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-[26px] leading-tight">The route maps</h2>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/70">
                    All route maps are custom SVG compositions drawn over a recoloured base map: “India location
                    map.svg” by Uwe Dedering (German Wikipedia), licensed CC BY-SA 3.0, via Wikimedia Commons.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/70">
                    Equirectangular projection, stretched by 106%; bounds N 37.5°, S 5.0°, W 67.0°, E 99.0°. The
                    recoloured base is shared under the same CC BY-SA 3.0 licence. Route lines, markers and
                    leg-view layouts are original to this project.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href="https://commons.wikimedia.org/wiki/File:India_location_map.svg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-[11px] font-bold text-cream-50 transition-colors hover:border-gold-300 hover:text-gold-200"
                    >
                      Base map file page
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href="https://creativecommons.org/licenses/by-sa/3.0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-[11px] font-bold text-cream-50 transition-colors hover:border-gold-300 hover:text-gold-200"
                    >
                      CC BY-SA 3.0
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="rounded-[32px] border border-ink-900/[0.07] bg-white p-6 shadow-soft sm:p-7">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-maroon-700" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-[24px] leading-tight text-ink-900">Honest limits</h2>
                      <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-900/65">
                        <li>
                          <span className="font-bold text-ink-900">Logo:</span> the 2026 official logo supplied by
                          SVDT. Only the surrounding white margin was trimmed and the crest cropped for the favicon;
                          the artwork is never recoloured, redrawn, stretched or AI-replaced.
                        </li>
                        <li>
                          <span className="font-bold text-ink-900">Coach photos:</span> real SVDT images from the
                          operator’s public redBus gallery. Rights remain with their owners; confirm permission
                          with SVDT / redBus before a public launch, and replace with higher-resolution originals
                          if supplied.
                        </li>
                        <li>
                          <span className="font-bold text-ink-900">Kashi sequence:</span> the 22-stop circuit follows
                          SVDT’s yatra flyer, stop for stop. City-level flyer entries “Allahabad” and “Prayag” are
                          identified editorially as Alopi Devi Mandir and Mankameshwar Temple. Final order is always
                          confirmed around temple timings.
                        </li>
                        <li>
                          <span className="font-bold text-ink-900">Fleet specifications:</span> per-vehicle
                          capacity, registration and amenities are not published on SVDT’s public profiles and
                          are therefore confirmed only in your written quotation.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
