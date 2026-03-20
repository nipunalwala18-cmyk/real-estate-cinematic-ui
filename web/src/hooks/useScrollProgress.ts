import { useState, useEffect, useRef } from 'react'
import type { RefObject } from 'react'

/**
 * Returns scroll progress (0–1) relative to a container element.
 * Progress = 0 when container top hits viewport top,
 * Progress = 1 when container bottom hits viewport bottom.
 */
export function useScrollProgress(containerRef: RefObject<HTMLElement>): number {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const update = () => {
      const el = containerRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return

      const raw = -rect.top / scrollable
      const clamped = Math.min(1, Math.max(0, raw))
      setProgress(clamped)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update() // initial
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [containerRef])

  return progress
}
