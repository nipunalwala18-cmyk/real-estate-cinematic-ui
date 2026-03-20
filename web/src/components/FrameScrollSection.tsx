import { useRef, useEffect } from 'react'
import { motion, useTransform, useMotionValue, animate, useReducedMotion } from 'framer-motion'
import { useFrameLoader } from '../hooks/useFrameLoader'
import { useScrollProgress } from '../hooks/useScrollProgress'

const TOTAL_FRAMES = 40
const SCROLL_HEIGHT = '300vh'

export default function FrameScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { frames, progress: loadProgress, ready, error } = useFrameLoader(TOTAL_FRAMES)
  const scrollProgress = useScrollProgress(containerRef as React.RefObject<HTMLElement>)

  // Smooth motion value for eased scroll
  const smoothProgress = useMotionValue(0)

  useEffect(() => {
    animate(smoothProgress, scrollProgress, {
      type: 'tween',
      duration: 0.12,
      ease: 'easeOut',
    })
  }, [scrollProgress, smoothProgress])

  // Draw frame on canvas whenever smoothProgress changes
  useEffect(() => {
    if (!ready || prefersReducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const unsubscribe = smoothProgress.on('change', (val) => {
      const idx = Math.min(TOTAL_FRAMES - 1, Math.floor(val * (TOTAL_FRAMES - 1)))
      const img = frames[idx]
      if (!img) return

      // Fit image to canvas
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(1, 0, 0, 1, 0, 0)

      // Subtle zoom: scale 1.0 → 1.08 over scroll
      const scale = 1 + val * 0.08
      const cx = canvas.width / 2
      const cy = canvas.height / 2
      ctx.translate(cx, cy)
      ctx.scale(scale, scale)
      ctx.translate(-cx, -cy)

      // Cover-fit the image
      const imgAspect = img.naturalWidth / img.naturalHeight
      const canvasAspect = canvas.width / canvas.height
      let drawW = canvas.width
      let drawH = canvas.height
      let drawX = 0
      let drawY = 0

      if (imgAspect > canvasAspect) {
        drawH = canvas.height
        drawW = drawH * imgAspect
        drawX = (canvas.width - drawW) / 2
      } else {
        drawW = canvas.width
        drawH = drawW / imgAspect
        drawY = (canvas.height - drawH) / 2
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH)
    })

    return unsubscribe
  }, [ready, frames, smoothProgress, prefersReducedMotion])

  // Blur-to-sharp at start
  const blurValue = useTransform(smoothProgress, [0, 0.15], [8, 0])
  const blurFilter = useTransform(blurValue, (v) => `blur(${v}px)`)

  // Overlay text: fade in 0→0.1, hold 0.1→0.6, fade out 0.6→0.75
  const overlayOpacity = useTransform(smoothProgress, [0, 0.08, 0.55, 0.72], [0, 1, 1, 0])
  const overlayY = useTransform(smoothProgress, [0, 0.08, 0.55, 0.72], [40, 0, 0, -30])

  // Reduced motion fallback
  if (prefersReducedMotion) {
    return (
      <section className="relative w-full h-screen overflow-hidden bg-black">
        <img
          src="/frames/ezgif-frame-001.jpg"
          alt="Luxury real estate property"
          className="w-full h-full object-cover opacity-80"
        />
        <OverlayContent opacity={1} y={0} />
      </section>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: SCROLL_HEIGHT }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">

        {/* Loading state */}
        {!ready && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black">
            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-200"
                style={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <p className="mt-4 text-white/50 text-sm tracking-widest uppercase">
              Loading {Math.round(loadProgress * 100)}%
            </p>
          </div>
        )}

        {/* Error fallback */}
        {error && (
          <img
            src="/frames/ezgif-frame-001.jpg"
            alt="Luxury real estate"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
        )}

        {/* Canvas */}
        {!error && (
          <motion.canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ filter: blurFilter }}
            aria-hidden="true"
          />
        )}

        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

        {/* Overlay content */}
        <OverlayContent opacity={overlayOpacity} y={overlayY} />
      </div>
    </div>
  )
}

// ─── Overlay ────────────────────────────────────────────────────────────────

interface OverlayProps {
  opacity: any
  y: any
}

function OverlayContent({ opacity, y }: OverlayProps) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
      style={{ opacity, y }}
    >
      <p className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
        Premium Real Estate
      </p>
      <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-shadow-lg mb-6">
        Find Your<br />Dream Property
      </h1>
      <p className="text-white/80 text-lg md:text-xl max-w-xl mb-10 font-light tracking-wide">
        Experience real estate like never before
      </p>
      <a
        href="#listings"
        className="pointer-events-auto inline-flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-gold-400 transition-colors duration-300"
      >
        Explore Listings
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </motion.div>
  )
}
