import { useMemo, useRef, useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { getStopDestination, roleLabels } from '../data/tours'
import { ASPECT, MARKER_PX, MAP, clampView, centerOf, fitPoints, project, viewFromCenter } from '../lib/map'
import { useElementWidth } from '../lib/useElementWidth'

const ROLE_STYLE = {
  start: { fill: '#FCF9F3', stroke: '#571725', text: '#360C15' },
  intermediate: { fill: '#D5AE6C', stroke: '#571725', text: '#26090F' },
  final: { fill: '#571725', stroke: '#F1D6A3', text: '#FCF9F3' },
}

/**
 * Zoomable, clickable route map for the four short signature yatras.
 * Renders the full outbound line and a dashed return path.
 */
export default function RouteMap({ tour, selected, onSelect }) {
  const wrapRef = useRef(null)
  const width = useElementWidth(wrapRef)
  const stops = tour.stops

  const items = useMemo(
    () =>
      stops.map((s, i) => {
        const dest = getStopDestination(s)
        return { ...s, dest, index: i, point: project(dest.lat, dest.lng) }
      }),
    [stops],
  )

  const fit = useMemo(() => fitPoints(items.map((i) => i.point), { minW: 260, pad: 0.56 }), [items])
  const [view, setView] = useState(fit)
  const [lastFit, setLastFit] = useState(fit)

  if (fit !== lastFit) {
    // Reset the view when the route changes.
    setLastFit(fit)
    setView(fit)
  }

  const pxToUnits = view.w / Math.max(width, 1)
  const rUnit = MARKER_PX * pxToUnits
  const zoom = (factor) => {
    const c = centerOf(view)
    setView(clampView(viewFromCenter(c.cx, c.cy, view.w * factor)))
  }

  const outbound = items.map((i) => `${i.point.x},${i.point.y}`).join(' ')
  const returnLine = `${items[items.length - 1].point.x},${items[items.length - 1].point.y} ${items[0].point.x},${items[0].point.y}`
  const selectedItem = items[selected] || items[0]

  return (
    <div
      ref={wrapRef}
      className="relative isolate w-full overflow-hidden rounded-4xl border border-ink-900/10 bg-[#0c1a1f] shadow-card"
      style={{ aspectRatio: String(ASPECT) }}
    >
      <svg
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        className="h-full w-full"
        role="group"
        aria-label={`Interactive route map for ${tour.name}`}
      >
        <defs>
          <filter id="map-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#000" floodOpacity="0.35" />
          </filter>
        </defs>

        <image
          href="/images/maps/india-location-map.svg"
          x="0"
          y="0"
          width={MAP.width}
          height={MAP.height}
          preserveAspectRatio="none"
        />

        {/* Route lines: saturated under-stroke plus fine gold line */}
        <polyline
          points={outbound}
          fill="none"
          stroke="#360C15"
          strokeOpacity="0.55"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={outbound}
          fill="none"
          stroke="#E4C58D"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={returnLine}
          fill="none"
          stroke="#E4C58D"
          strokeWidth="2.2"
          strokeDasharray="2 7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.9"
        />

        {items.map((item, i) => {
          const isSelected = i === selected
          const style = ROLE_STYLE[item.role] || ROLE_STYLE.intermediate
          const px = item.point.x
          const py = item.point.y
          const r = (isSelected ? 14 : 10.5) * pxToUnits
          const fontSize = (isSelected ? 12.5 : 11.5) * pxToUnits
          const labelOnLeft = px > view.x + view.w * 0.68
          const labelX = px + (labelOnLeft ? -(r + 8 * pxToUnits) : r + 8 * pxToUnits)
          return (
            <g key={item.dest.id}>
              {isSelected && (
                <>
                  <circle
                    cx={px}
                    cy={py}
                    r={r * 1.85}
                    fill="none"
                    stroke="#E4C58D"
                    strokeOpacity="0.55"
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={px} cy={py} r={r * 2.5} fill="#E4C58D" opacity="0.14" />
                </>
              )}
              <g
                role="button"
                tabIndex={0}
                aria-label={`Stop ${i + 1}: ${item.dest.name}. ${roleLabels[item.role] || ''}`}
                aria-pressed={isSelected}
                onClick={() => onSelect(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(i)
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <circle
                  cx={px}
                  cy={py}
                  r={r}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#map-soft-shadow)"
                />
                <text
                  x={px}
                  y={py + 0.5 * pxToUnits}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="800"
                  fontSize={fontSize}
                  fill={style.text}
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {i + 1}
                </text>
              </g>
              <text
                x={labelX}
                y={py + 0.5 * pxToUnits}
                textAnchor={labelOnLeft ? 'end' : 'start'}
                dominantBaseline="middle"
                fontFamily="Manrope, sans-serif"
                fontWeight="700"
                fontSize={(isSelected ? 13 : 11.5) * pxToUnits}
                fill={isSelected ? '#F5D9A5' : '#F6EFE3'}
                stroke="#0c1a1f"
                strokeWidth={3.5 * pxToUnits}
                paintOrder="stroke"
                strokeLinejoin="round"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {item.dest.shortName}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="pointer-events-none absolute left-3 top-3 hidden items-center gap-2 rounded-full border border-white/10 bg-ink-950/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-cream-50/85 backdrop-blur-md sm:inline-flex">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
        Indicative route map
      </div>

      <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-950/75 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={() => zoom(0.8)}
          className="inline-flex h-9 w-9 items-center justify-center text-cream-50 transition-colors hover:bg-white/10"
          aria-label="Zoom in on map"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => zoom(1.25)}
          className="inline-flex h-9 w-9 items-center justify-center border-y border-white/10 text-cream-50 transition-colors hover:bg-white/10"
          aria-label="Zoom out on map"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setView(fit)}
          className="inline-flex h-9 w-9 items-center justify-center text-cream-50 transition-colors hover:bg-white/10"
          aria-label="Reset map view"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-white/10 bg-ink-950/78 px-3.5 py-2 text-[10px] font-semibold text-cream-50/85 backdrop-blur-md sm:inset-x-auto sm:left-3">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-[#571725] bg-cream-50" /> Start
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-[#571725] bg-gold-400" /> En route
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-gold-200 bg-maroon-700" /> Final destination
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-px w-4 border-t-2 border-dashed border-gold-300" /> Return
        </span>
      </div>

      <p className="sr-only">
        Selected stop: {selectedItem.index + 1}. {selectedItem.dest.name}. Map is indicative and not to
        scale.
      </p>
    </div>
  )
}
