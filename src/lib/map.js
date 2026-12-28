/**
 * Projection helpers for the custom SVG yatra maps.
 *
 * Base map: Wikimedia Commons "India location map.svg" (Uwe Dedering, CC BY-SA).
 * Equirectangular projection stretched by 106%, geographic limits N 37.5°,
 * S 5.0°, W 67.0° E, 99.0° E, viewBox 0 0 1500 1614.844.
 */
export const MAP = {
  width: 1500,
  height: 1614.844,
  north: 37.5,
  south: 5.0,
  west: 67.0,
  east: 99.0,
}

export const project = (lat, lng) => ({
  x: ((lng - MAP.west) / (MAP.east - MAP.west)) * MAP.width,
  y: ((MAP.north - lat) / (MAP.north - MAP.south)) * MAP.height,
})

export const ASPECT = 4 / 3
export const MARKER_PX = 11

export const viewFromCenter = (cx, cy, w) => ({
  x: cx - w / 2,
  y: cy - (w / ASPECT) / 2,
  w,
  h: w / ASPECT,
})

export const centerOf = (view) => ({ cx: view.x + view.w / 2, cy: view.y + view.h / 2 })

/** Fit a set of projected points with breathing room (keeps a 4:3 frame). */
export const fitPoints = (points, { minW = 240, minH = 180, pad = 0.56 } = {}) => {
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const spanX = Math.max(maxX - minX, 1)
  const spanY = Math.max(maxY - minY, 1)
  // The points should fill `pad` of the frame in both directions: the frame is
  // 4:3, so its height is w / ASPECT and w must satisfy spanY = pad * w / ASPECT.
  const w = Math.max(spanX / pad, (spanY * ASPECT) / pad, minW, minH * ASPECT)
  return viewFromCenter((minX + maxX) / 2, (minY + maxY) / 2, w)
}

/** Width of the zoomed Kashi darshan view; below KASHI_FAN_THRESHOLD the fan opens. */
export const KASHI_W = 12.4
export const KASHI_FAN_THRESHOLD = 80
export const OVERVIEW_VIEW = { x: -180, y: 160, w: 1900, h: 1425 }

export const clampView = (view) => {
  const minW = 8.5
  const maxW = 2300
  const w = Math.min(Math.max(view.w, minW), maxW)
  const h = w / ASPECT
  // Keep the frame close to the map; small overscroll is fine for ocean margins.
  const cx = Math.min(Math.max(view.x + view.w / 2, -80), MAP.width + 80)
  const cy = Math.min(Math.max(view.y + view.h / 2, 80), MAP.height - 60)
  return { x: cx - w / 2, y: cy - h / 2, w, h }
}
