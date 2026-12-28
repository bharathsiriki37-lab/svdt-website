import { useEffect, useState } from 'react'

export function useElementWidth(ref, fallback = 800) {
  const [width, setWidth] = useState(fallback)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const update = () => {
      const next = node.getBoundingClientRect().width
      if (next > 0) setWidth(next)
    }
    update()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  return width
}
