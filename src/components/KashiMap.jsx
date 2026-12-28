import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, Minus, Plus, RotateCcw } from 'lucide-react'
import { getStopDestination } from '../data/tours'
import {
  ASPECT,
  KASHI_FAN_THRESHOLD,
  KASHI_W,
  MAP,
  OVERVIEW_VIEW,
  clampView,
  fitPoints,
  project,
} from '../lib/map'
import { useElementWidth } from '../lib/useElementWidth'

const ROLE_STYLE = {
  start: { fill: '#FCF9F3', stroke: '#571725', text: '#360C15' },
  outbound: { fill: '#D5AE6C', stroke: '#571725', text: '#26090F' },
  darshan: { fill: '#1F4B55', stroke: '#F1D6A3', text: '#FCF9F3' },
  final: { fill: '#571725', stroke: '#F1D6A3', text: '#FCF9F3' },
  return: { fill: '#CFE0DF', stroke: '#10252B', text: '#0C1B1F' },
}

/** Below this card width the Kashi zoom uses the compact layout. */
const WIDE_LAYOUT_MIN = 600
/** At or above this width the legend sits over the bottom of the card. */
const LEGEND_OVERLAY_MIN = 768
/** Minimum centre-to-centre distance (px) when separating crowded markers. */
const MIN_MARKER_GAP = 28
/** Inset (px) keeping markers off the card edge. */
const EDGE_PAD = 15
/** Radius (px) of the ring drawn around the selected marker (14 × 1.9). */
const RING_PX = 14 * 1.9

/**
 * Kashi zoom layout, keyed by destination id.
 *
 * WIDE (card ≥ 600px): [dx, dy, labelSide] in pixels from the anchor
 * (centre-x, 0.565 × height) on an 812px-wide card, scaled with card width.
 *
 * COMPACT (card < 600px): [xFraction, yFraction, labelSide] of the card.
 * Only the selected marker's label is drawn in the compact layout.
 */
const SLOTS_WIDE = {
  sarnath: [0, -235, 'r'],
  annapurna: [-235, -175, 'r'],
  kaalBhairav: [-95, -150, 'l'],
  durgaKund: [100, -170, 'r'],
  manikarnika: [255, -95, 'l'],
  dashashwamedh: [295, 0, 'l'],
  vishalakshi: [225, 95, 'r'],
  newVishwanath: [115, 160, 'r'],
  tulsiManas: [-35, 150, 'r'],
  sankatMochan: [-225, 110, 'r'],
  kashiVishwanath: [-10, 10, 'l'],
}

const SLOTS_COMPACT = {
  sarnath: [0.5, 0.155, 'r'],
  annapurna: [0.22, 0.2, 'r'],
  durgaKund: [0.66, 0.21, 'l'],
  kaalBhairav: [0.26, 0.37, 'r'],
  manikarnika: [0.7, 0.37, 'l'],
  sankatMochan: [0.12, 0.55, 'r'],
  kashiVishwanath: [0.5, 0.56, 'r'],
  dashashwamedh: [0.87, 0.72, 'l'],
  tulsiManas: [0.2, 0.72, 'r'],
  vishalakshi: [0.76, 0.85, 'l'],
  newVishwanath: [0.5, 0.85, 'r'],
}

/**
 * Small screen-space pushes (px at an 812px card, scaled with width) that
 * seed crowded markers in a readable direction around their zone anchor
 * before the de-overlap pass runs: [anchorDestinationId, dx, dy].
 */
const ZONE_SEEDS = {
  sarnath: ['kashiVishwanath', 34, -22],
  gaya: ['kashiVishwanath', 64, 10],
  bodhgaya: ['kashiVishwanath', 40, 44],
  prayagraj: ['kashiVishwanath', -58, -24],
  chitrakoot: ['kashiVishwanath', -66, 12],
  ayodhya: ['kashiVishwanath', -28, -42],
  vijayawada: ['rajamahendravaram', -30, 22],
  bhadrachalam: ['rajamahendravaram', -4, -32],
}

/** Sarnath sits beside Varanasi, so it joins the Kashi fan when zoomed in. */
const joinsKashiFan = (item) => item.isKashi || item.dest.id === 'sarnath'

/**
 * Conservative advance-width estimate (in em) for a Manrope Bold label,
 * calibrated against rendered bounding boxes with a small safety margin.
 */
const labelEm = (text) => {
  let em = 0
  for (const ch of text) {
    if (ch === ' ') em += 0.28
    else if ('iljtfrI.,:;!|'.includes(ch)) em += 0.34
    else if ('mw'.includes(ch)) em += 0.86
    else if (ch >= 'A' && ch <= 'Z') em += 0.7
    else em += 0.56
  }
  return em * 1.04
}

/** Distance from a point to a rectangle (0 when the point is inside). */
const rectPointDist = (rect, x, y) => {
  const nx = Math.max(rect.x, Math.min(x, rect.x + rect.w))
  const ny = Math.max(rect.y, Math.min(y, rect.y + rect.h))
  return Math.hypot(x - nx, y - ny)
}

function LegendContent() {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[10px] font-semibold text-cream-50/85 sm:gap-x-4">
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-[#571725] bg-cream-50" /> Start
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-[#571725] bg-gold-400" /> Outbound
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-gold-200 bg-[#1F4B55]" /> Kashi Darshan
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-gold-200 bg-maroon-700" /> Final destination
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-[#10252B] bg-[#CFE0DF]" /> Return
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-px w-4 border-t-2 border-solid border-gold-300" /> Outbound route
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-px w-4 border-t-2 border-dashed border-gold-300" /> Return route
      </span>
    </div>
  )
}

export default function KashiMap({ tour, selected, onSelect }) {
  const wrapRef = useRef(null)
  const width = Math.max(useElementWidth(wrapRef, 812), 1)
  const height = width / ASPECT
  const wideLayout = width >= WIDE_LAYOUT_MIN
  const legendOverlay = width >= LEGEND_OVERLAY_MIN
  const anchorY = wideLayout ? 0.565 : 0.56

  const items = useMemo(
    () =>
      tour.stops.map((s, i) => {
        const dest = getStopDestination(s)
        return {
          ...s,
          dest,
          index: i,
          point: project(dest.lat, dest.lng),
          isKashi: s.role === 'darshan' || s.role === 'final',
        }
      }),
    [tour],
  )

  const kashiCenter = useMemo(() => {
    const cluster = items.filter((i) => i.isKashi)
    return {
      x: cluster.reduce((sum, i) => sum + i.point.x, 0) / cluster.length,
      y: cluster.reduce((sum, i) => sum + i.point.y, 0) / cluster.length,
    }
  }, [items])

  const outboundView = useMemo(
    () => fitPoints(items.slice(0, 18).map((i) => i.point), { pad: 0.6, minW: 500 }),
    [items],
  )
  const returnView = useMemo(
    () => fitPoints([...items.slice(17), items[0]].map((i) => i.point), { pad: 0.58, minW: 500 }),
    [items],
  )
  // The Kashi view places the cluster mean at the fan anchor for the current
  // card width; it is re-derived when the layout mode changes.
  const kashiView = useMemo(() => {
    const h = KASHI_W / ASPECT
    return { x: kashiCenter.x - KASHI_W / 2, y: kashiCenter.y - anchorY * h, w: KASHI_W, h }
  }, [kashiCenter, anchorY])

  const [view, setView] = useState(OVERVIEW_VIEW)
  const [preset, setPreset] = useState('india')

  // Keep the Kashi preset centred on the fan anchor if the card resizes
  // across the wide/compact layout threshold.
  useEffect(() => {
    if (preset === 'kashi') setView(kashiView)
  }, [preset, kashiView])

  // Where the Kashi cluster mean falls on the current card.
  const kashiPx = {
    x: ((kashiCenter.x - view.x) / view.w) * width,
    y: ((kashiCenter.y - view.y) / view.h) * height,
  }
  const kashiInFrame =
    kashiPx.x > 0 && kashiPx.x < width && kashiPx.y > 0 && kashiPx.y < height
  const showKashi = view.w < KASHI_FAN_THRESHOLD && kashiInFrame

  // React to the selected stop: bring a Kashi shrine into the Kashi view, and
  // bring an off-screen outbound or return stop back into frame. Manual zooming
  // is left untouched unless the selected marker would be out of view.
  useEffect(() => {
    const item = items[selected]
    if (!item) return
    if (item.isKashi) {
      const inFrame =
        kashiPx.x > 0 && kashiPx.x < width && kashiPx.y > 0 && kashiPx.y < height
      if (view.w >= KASHI_FAN_THRESHOLD || !inFrame) setPreset('kashi')
      return
    }
    const p = item.point
    const visible =
      p.x > view.x + view.w * 0.03 &&
      p.x < view.x + view.w * 0.97 &&
      p.y > view.y + view.h * 0.03 &&
      p.y < view.y + view.h * 0.9
    if (!visible) {
      if (item.role === 'return') {
        setView(returnView)
        setPreset('return')
      } else if (item.role === 'start' || item.role === 'outbound') {
        setView(outboundView)
        setPreset('outbound')
      } else {
        setView(OVERVIEW_VIEW)
        setPreset('india')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  const goPreset = (name) => {
    setPreset(name)
    if (name === 'india') {
      setView(OVERVIEW_VIEW)
      if (items[selected]?.role === 'darshan') onSelect(17)
    } else if (name === 'outbound') {
      setView(outboundView)
      if (items[selected]?.role === 'return' || items[selected]?.role === 'darshan') onSelect(0)
    } else if (name === 'return') {
      setView(returnView)
      if (!['return'].includes(items[selected]?.role)) onSelect(18)
    } else if (name === 'kashi') {
      setView(kashiView)
      if (!items[selected]?.isKashi) onSelect(8)
    }
  }

  // Zoom around the selected stop so the focus stays put while the map scales.
  const zoom = (factor) => {
    const item = items[selected]
    const focus = item ? item.point : { x: view.x + view.w / 2, y: view.y + view.h / 2 }
    const fx = (focus.x - view.x) / view.w
    const fy = (focus.y - view.y) / view.h
    const inView = fx > 0.04 && fx < 0.96 && fy > 0.04 && fy < 0.96
    const ax = inView ? fx : 0.5
    const ay = inView ? fy : 0.5
    const nextW = Math.min(Math.max(view.w * factor, 8.5), 2300)
    const nextH = nextW / ASPECT
    setView(
      clampView({ x: focus.x - ax * nextW, y: focus.y - ay * nextH, w: nextW, h: nextH }),
    )
    setPreset('custom')
  }

  const openKashiCluster = () => {
    setPreset('kashi')
    setView(kashiView)
    onSelect(8)
  }

  const pxToUnits = view.w / width

  /* ------------------------------------------------------------------ *
   * Placement: compute every marker in card pixels first, then convert  *
   * to map units. Route lines use true coordinates; leader lines join   *
   * displaced markers back to their true locations.                     *
   * ------------------------------------------------------------------ */

  const truePx = new Map(
    items.map((item) => [
      item.dest.id,
      {
        x: ((item.point.x - view.x) / view.w) * width,
        y: ((item.point.y - view.y) / view.h) * height,
      },
    ]),
  )

  // Fan slot positions (Kashi zoom only), clamped so the fan stays on-card
  // even when the user free-zooms near Varanasi.
  const slotPx = new Map()
  if (showKashi) {
    const designAnchor = { x: width / 2, y: height * anchorY }
    const offsets = new Map()
    const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
    for (const [id, v] of Object.entries(wideLayout ? SLOTS_WIDE : SLOTS_COMPACT)) {
      let dx
      let dy
      let side
      if (wideLayout) {
        const s = width / 812
        dx = v[0] * s
        dy = v[1] * s
        side = v[2]
      } else {
        dx = v[0] * width - designAnchor.x
        dy = v[1] * height - designAnchor.y
        side = v[2]
      }
      offsets.set(id, { dx, dy, side })
      bounds.minX = Math.min(bounds.minX, dx)
      bounds.maxX = Math.max(bounds.maxX, dx)
      bounds.minY = Math.min(bounds.minY, dy)
      bounds.maxY = Math.max(bounds.maxY, dy)
    }
    const ax = Math.min(
      Math.max(kashiPx.x, RING_PX - bounds.minX),
      width - RING_PX - bounds.maxX,
    )
    const ay = Math.min(
      Math.max(kashiPx.y, RING_PX - bounds.minY),
      height - RING_PX - bounds.maxY,
    )
    for (const [id, o] of offsets) {
      slotPx.set(id, { x: ax + o.dx, y: ay + o.dy, side: o.side })
    }
  }

  const seedScale = Math.min(1.25, Math.max(0.4, width / 812))
  const layout = items.map((item) => {
    const id = item.dest.id
    const tp = truePx.get(id)
    const visible = showKashi || item.role !== 'darshan'
    const inFrame = tp.x > -16 && tp.x < width + 16 && tp.y > -16 && tp.y < height + 16
    const fanned = showKashi && visible && joinsKashiFan(item)
    if (fanned) {
      const slot = slotPx.get(id)
      return {
        item,
        visible,
        fanned: true,
        inFrame: true,
        tx: tp.x,
        ty: tp.y,
        x: slot.x,
        y: slot.y,
        side: slot.side,
      }
    }
    let x = tp.x
    let y = tp.y
    if (inFrame) {
      const seed = ZONE_SEEDS[id]
      if (seed) {
        const anchorPx = truePx.get(seed[0])
        x = anchorPx.x + seed[1] * seedScale
        y = anchorPx.y + seed[2] * seedScale
      }
      x = Math.min(Math.max(x, EDGE_PAD), width - EDGE_PAD)
      y = Math.min(Math.max(y, EDGE_PAD), height - EDGE_PAD)
    }
    return { item, visible, fanned: false, inFrame, tx: tp.x, ty: tp.y, x, y, side: x / width > 0.72 ? 'l' : 'r' }
  })

  // De-overlap crowded markers in screen space so every visible number keeps
  // a comfortable gap at any card width.
  const movable = layout.filter((l) => l.visible && !l.fanned && l.inFrame)
  for (let iter = 0; iter < 80; iter++) {
    let moved = false
    for (let i = 0; i < movable.length; i++) {
      for (let j = i + 1; j < movable.length; j++) {
        const a = movable[i]
        const b = movable[j]
        let dx = b.x - a.x
        let dy = b.y - a.y
        let d = Math.hypot(dx, dy)
        if (d < MIN_MARKER_GAP) {
          if (d < 0.01) {
            dx = 1
            dy = 0
            d = 1
          }
          const push = (MIN_MARKER_GAP - d) / 2
          dx /= d
          dy /= d
          a.x -= dx * push
          a.y -= dy * push
          b.x += dx * push
          b.y += dy * push
          moved = true
        }
      }
    }
    for (const l of movable) {
      l.x = Math.min(Math.max(l.x, EDGE_PAD), width - EDGE_PAD)
      l.y = Math.min(Math.max(l.y, EDGE_PAD), height - EDGE_PAD)
    }
    if (!moved) break
  }

  // Screen-space footprint of the zoom controls pinned to the top-right corner
  // of the card (three 36px buttons plus borders and inset).
  const zoomZone = { x: width - 52, y: 8, w: 48, h: 118 }

  /* ------------------------------------------------------------------ *
   * Compact labels: below 600px only the selected stop's label is    *
   * shown, so it is placed around the selection ring by trying the    *
   * preferred side, the other side, below/above and the diagonals,    *
   * shrinking from 13px to 10px until it clears every marker, the     *
   * zoom controls and the card edges.                                 *
   * ------------------------------------------------------------------ */
  let compactLabel = null
  if (!wideLayout) {
    const lay = layout.find((l) => l.visible && l.item.index === selected)
    if (lay) {
      const em = labelEm(lay.item.dest.shortName)
      const ringGap = 14 * 1.9 + 4
      const others = layout.filter(
        (l) =>
          l.visible &&
          l.item.index !== selected &&
          l.x > -14 &&
          l.x < width + 14 &&
          l.y > -14 &&
          l.y < height + 14,
      )
      const pref = lay.side === 'l' ? 'l' : 'r'
      const modes = [pref, pref === 'r' ? 'l' : 'r', 'below', 'above', 'br', 'bl', 'tr', 'tl']
      let best = null
      for (const fs of [13, 12, 11, 10.5, 10]) {
        const w = em * fs
        const h = 1.38 * fs
        const d = ringGap * 0.72
        for (const mode of modes) {
          let rect
          if (mode === 'r') rect = { x: lay.x + ringGap, y: lay.y - h / 2, w, h }
          else if (mode === 'l') rect = { x: lay.x - ringGap - w, y: lay.y - h / 2, w, h }
          else if (mode === 'below') rect = { x: lay.x - w / 2, y: lay.y + ringGap, w, h }
          else if (mode === 'above') rect = { x: lay.x - w / 2, y: lay.y - ringGap - h, w, h }
          else if (mode === 'br') rect = { x: lay.x + d, y: lay.y + d, w, h }
          else if (mode === 'bl') rect = { x: lay.x - d - w, y: lay.y + d, w, h }
          else if (mode === 'tr') rect = { x: lay.x + d, y: lay.y - d - h, w, h }
          else rect = { x: lay.x - d - w, y: lay.y - d - h, w, h }

          let penalty = 0
          penalty += Math.max(0, 2 - rect.x) + Math.max(0, rect.x + w - (width - 2))
          penalty += Math.max(0, 2 - rect.y) + Math.max(0, rect.y + h - (height - 2))
          for (const o of others) {
            penalty += Math.max(0, 10.5 + 3 - rectPointDist(rect, o.x, o.y))
          }
          const ox = Math.max(
            0,
            Math.min(rect.x + w, zoomZone.x + zoomZone.w) - Math.max(rect.x, zoomZone.x),
          )
          const oy = Math.max(
            0,
            Math.min(rect.y + h, zoomZone.y + zoomZone.h) - Math.max(rect.y, zoomZone.y),
          )
          if (ox > 0 && oy > 0) penalty += 40 + ox * oy * 0.05

          if (!best || penalty < best.penalty - 1e-6) {
            best = { rect, fs, mode, penalty }
            if (penalty === 0) break
          }
        }
        if (best && best.penalty === 0) break
      }
      const { rect, fs, mode } = best
      const anchor =
        mode === 'l' || mode === 'bl' || mode === 'tl'
          ? 'end'
          : mode === 'r' || mode === 'br' || mode === 'tr'
            ? 'start'
            : 'middle'
      compactLabel = {
        x:
          anchor === 'start'
            ? rect.x
            : anchor === 'end'
              ? rect.x + rect.w
              : rect.x + rect.w / 2,
        y: rect.y + 0.8 * fs,
        anchor,
        fontSizePx: fs,
        rect,
      }
    }
  }

  const toUnits = (px, py) => ({
    x: view.x + (px / width) * view.w,
    y: view.y + (py / height) * view.h,
  })

  // Resolve display geometry for every visible marker.
  const markers = layout
    .filter((l) => l.visible)
    .map((l) => {
      const pt = toUnits(l.x, l.y)
      const displaced = Math.hypot(l.x - l.tx, l.y - l.ty)
      const isSelected = l.item.index === selected
      const style = ROLE_STYLE[l.item.role] || ROLE_STYLE.outbound
      const rPx = isSelected ? 14 : 10.5
      const r = rPx * pxToUnits
      const showLabel = showKashi
        ? l.fanned
          ? wideLayout || isSelected
          : isSelected
        : isSelected
      return {
        ...l,
        pt,
        displaced,
        isSelected,
        style,
        rPx,
        r,
        showLabel,
        label: null,
      }
    })

  // Selected marker last so its ring and label sit on top.
  const markerOrder = [...markers].sort(
    (a, b) => Number(a.isSelected) - Number(b.isSelected),
  )

  /* ------------------------------------------------------------------ *
   * Label placement. Every visible label is chosen against the real  *
   * geometry: other markers (including the selected ring), labels     *
   * already placed, the zoom controls and the card edges.             *
   * ------------------------------------------------------------------ */
  const rectsOverlap = (a, b, pad = 0) =>
    a.x < b.x + b.w + pad && a.x + a.w > b.x - pad && a.y < b.y + b.h + pad && a.y + a.h > b.y - pad
  const zoomPenalty = (rect) => {
    const ox = Math.min(rect.x + rect.w, zoomZone.x + zoomZone.w) - Math.max(rect.x, zoomZone.x)
    const oy = Math.min(rect.y + rect.h, zoomZone.y + zoomZone.h) - Math.max(rect.y, zoomZone.y)
    return ox > 0 && oy > 0 ? 40 + Math.min(ox, oy) * 4 : 0
  }
  const boundsPenalty = (rect) =>
    Math.max(0, 2 - rect.x) +
    Math.max(0, rect.x + rect.w - (width - 2)) +
    Math.max(0, 2 - rect.y) +
    Math.max(0, rect.y + rect.h - (height - 2))

  for (const m of markerOrder) {
    if (!m.showLabel) continue
    if (!wideLayout && compactLabel) {
      m.label = compactLabel
      continue
    }
    const em = labelEm(m.item.dest.shortName)
    const isSel = m.isSelected
    const baseFs = isSel ? 13 : 11.5
    const ringGap = isSel ? 14 * 1.9 + 4.5 : 10.5 + 5
    const pref = m.side === 'l' ? 'l' : 'r'
    const modes = [pref, pref === 'r' ? 'l' : 'r', 'below', 'above']
    const placed = markerOrder.filter((o) => o !== m && o.label)
    let best = null
    for (const fs of [baseFs, baseFs - 1, baseFs - 2]) {
      if (fs < 10) break
      const w = em * fs
      const h = 1.38 * fs
      for (const mode of modes) {
        let rect
        if (mode === 'r') rect = { x: m.x + ringGap, y: m.y - h / 2, w, h }
        else if (mode === 'l') rect = { x: m.x - ringGap - w, y: m.y - h / 2, w, h }
        else if (mode === 'below') rect = { x: m.x - w / 2, y: m.y + ringGap, w, h }
        else rect = { x: m.x - w / 2, y: m.y - ringGap - h, w, h }

        let penalty = boundsPenalty(rect) + zoomPenalty(rect)
        for (const o of markerOrder) {
          if (o === m) continue
          const clearance = o.isSelected ? 14 * 1.9 + 1.5 : 10.5 + 2
          penalty += Math.max(0, clearance - rectPointDist(rect, o.x, o.y))
        }
        for (const o of placed) {
          if (rectsOverlap(rect, o.label.rect, 1)) {
            const ox = Math.min(rect.x + w, o.label.rect.x + o.label.rect.w) - Math.max(rect.x, o.label.rect.x)
            const oy = Math.min(rect.y + h, o.label.rect.y + o.label.rect.h) - Math.max(rect.y, o.label.rect.y)
            penalty += 8 + Math.min(ox, oy) * 2
          }
        }
        if (!best || penalty < best.penalty - 1e-6) {
          best = { rect, fs, mode, penalty }
          if (penalty === 0) break
        }
      }
      if (best && best.penalty === 0) break
    }
    const { rect, fs, mode } = best
    const anchor =
      mode === 'r' ? 'start' : mode === 'l' ? 'end' : 'middle'
    m.label = {
      x: anchor === 'start' ? rect.x : anchor === 'end' ? rect.x + rect.w : rect.x + rect.w / 2,
      y: rect.y + 0.8 * fs,
      anchor,
      fontSizePx: fs,
      rect,
    }
  }

  const labelOrder = markerOrder.filter((m) => m.showLabel)

  // Route polylines follow true geography; leaders reconnect displaced markers.
  const outboundPoints = items
    .slice(0, 18)
    .map((i) => `${i.point.x},${i.point.y}`)
    .join(' ')
  const returnPoints = [items[17], ...items.slice(18), items[0]]
    .map((i) => `${i.point.x},${i.point.y}`)
    .join(' ')

  const leaders = markers.filter((m) => m.inFrame && m.displaced > 2)

  const clusterVisible =
    !showKashi && kashiPx.x > -10 && kashiPx.x < width + 10 && kashiPx.y > -10 && kashiPx.y < height + 10

  const clusterButton = (extraClass) => (
    <button
      type="button"
      onClick={openKashiCluster}
      className={`group inline-flex items-center gap-1.5 rounded-full border border-gold-300/70 bg-ink-950/92 py-1.5 pl-2 pr-3 text-[10px] font-bold text-cream-50 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:border-gold-200 hover:bg-maroon-800 hover:brightness-110 sm:text-[11px] ${extraClass}`}
      aria-label="Open the Kashi darshan cluster: stops 9 to 17, nine shrines in Varanasi"
    >
      <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gold-sheen text-ink-950">
        <MapPin className="h-3 w-3" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap">Kashi darshan · 9 stops</span>
    </button>
  )

  const presets = [
    { id: 'india', label: 'All India' },
    { id: 'outbound', label: 'Outbound' },
    { id: 'kashi', label: 'Kashi Darshan' },
    { id: 'return', label: 'Return' },
  ]

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Map view presets"
          className="inline-flex flex-wrap gap-1 rounded-full border border-ink-900/10 bg-white p-1 shadow-sm"
        >
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goPreset(p.id)}
              aria-pressed={preset === p.id}
              className={`rounded-full px-3.5 py-2 text-[11px] font-bold transition-all duration-300 sm:text-xs ${
                preset === p.id
                  ? 'bg-maroon-800 text-cream-50 shadow-soft'
                  : 'text-ink-900/65 hover:bg-cream-100 hover:text-maroon-800'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="hidden text-[11px] font-bold uppercase tracking-[0.16em] text-ink-900/40 lg:block">
          Tap a marker or stop name to explore
        </p>
      </div>

      <div
        ref={wrapRef}
        className="relative isolate w-full overflow-hidden rounded-4xl bg-[#0c1a1f] shadow-card ring-1 ring-inset ring-ink-900/10"
        style={{ aspectRatio: String(ASPECT) }}
      >
        <svg
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          className="h-full w-full"
          role="group"
          aria-label="Interactive 22-stop Kashi Yatra route map. Select a numbered marker to view its destination details."
        >
          <defs>
            <filter id="kashi-map-shadow" x="-20%" y="-20%" width="140%" height="140%">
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

          {/* Outbound route: Rajamahendravaram → Kashi Vishwanath */}
          <polyline
            points={outboundPoints}
            fill="none"
            stroke="#360C15"
            strokeOpacity="0.55"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={outboundPoints}
            fill="none"
            stroke="#E4C58D"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Return route: Kashi → Sarnath → Gaya → Bodh Gaya → Bhadrachalam → home */}
          <polyline
            points={returnPoints}
            fill="none"
            stroke="#0C1B1F"
            strokeOpacity="0.6"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={returnPoints}
            fill="none"
            stroke="#F1D6A3"
            strokeWidth="2.4"
            strokeDasharray="2.5 8"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Leader lines from true locations to fanned or nudged markers */}
          {leaders.map((m) => (
            <g key={`leader-${m.item.dest.id}`} aria-hidden="true">
              <line
                x1={m.item.point.x}
                y1={m.item.point.y}
                x2={m.pt.x}
                y2={m.pt.y}
                stroke="#E4C58D"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeDasharray="1.5 3"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={m.item.point.x}
                cy={m.item.point.y}
                r={2.1 * pxToUnits}
                fill="#E4C58D"
              />
            </g>
          ))}

          {/* Markers (selected drawn last so its ring sits on top) */}
          {markerOrder.map((m) => {
            const { item, pt, r, rPx, isSelected, style } = m
            const hitR = Math.max(rPx * 1.1, 17) * pxToUnits
            return (
              <g
                key={item.dest.id}
                role="button"
                tabIndex={0}
                aria-label={`Stop ${item.index + 1}: ${item.dest.name}`}
                aria-pressed={isSelected}
                onClick={() => onSelect(item.index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(item.index)
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <circle cx={pt.x} cy={pt.y} r={hitR} fill="transparent" pointerEvents="all" />
                {isSelected && (
                  <>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={r * 1.9}
                      fill="none"
                      stroke="#E4C58D"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx={pt.x} cy={pt.y} r={r * 2.75} fill="#E4C58D" opacity="0.13" />
                  </>
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={r}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#kashi-map-shadow)"
                />
                <text
                  x={pt.x}
                  y={pt.y + 0.5 * pxToUnits}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="800"
                  fontSize={(item.isKashi ? (isSelected ? 13 : 11) : isSelected ? 13 : 10.5) * pxToUnits}
                  fill={style.text}
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {item.index + 1}
                </text>
              </g>
            )
          })}

          {/* Labels drawn above every marker */}
          {labelOrder.map((m) => {
            const { item, isSelected, label } = m
            return (
              <text
                key={`label-${item.dest.id}`}
                aria-hidden="true"
                x={view.x + label.x * pxToUnits}
                y={view.y + label.y * pxToUnits}
                textAnchor={label.anchor}
                dominantBaseline="middle"
                fontFamily="Manrope, sans-serif"
                fontWeight="700"
                fontSize={label.fontSizePx * pxToUnits}
                fill={isSelected ? '#F5D9A5' : '#F6EFE3'}
                stroke="#0c1a1f"
                strokeWidth={4 * pxToUnits}
                paintOrder="stroke"
                strokeLinejoin="round"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {item.dest.shortName}
              </text>
            )
          })}
        </svg>

        {clusterVisible && wideLayout && clusterButton('absolute left-3 top-3 z-10')}

        <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-950/78 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => zoom(0.78)}
            className="inline-flex h-9 w-9 items-center justify-center text-cream-50 transition-colors hover:bg-white/10"
            aria-label="Zoom in on map"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => zoom(1.28)}
            className="inline-flex h-9 w-9 items-center justify-center border-y border-white/10 text-cream-50 transition-colors hover:bg-white/10"
            aria-label="Zoom out on map"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goPreset('india')}
            className="inline-flex h-9 w-9 items-center justify-center text-cream-50 transition-colors hover:bg-white/10"
            aria-label="Reset map to all India view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {legendOverlay && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-ink-950/82 px-3 py-2.5 backdrop-blur-md">
            <LegendContent />
          </div>
        )}

        <p className="sr-only">
          {showKashi
            ? 'Kashi darshan view showing ten shrines in Varanasi and Sarnath. Markers fan out into a readable layout with leader lines to their true locations.'
            : 'Overview map. Kashi Vishwanath is shown at Varanasi, with a Kashi darshan button to open the nine other shrines.'}{' '}
          Selected stop: {items[selected]?.index + 1}. {items[selected]?.dest.name}. Map is indicative and
          not to scale.
        </p>
      </div>

      {clusterVisible && !wideLayout && (
        <div className="mt-2 flex">
          {clusterButton('shadow-soft hover:border-gold-200')}
        </div>
      )}

      {!legendOverlay && (
        <div className="mt-2 rounded-3xl border border-ink-900/10 bg-[#0c1a1f] px-3.5 py-3 shadow-soft">
          <LegendContent />
        </div>
      )}
    </div>
  )
}
