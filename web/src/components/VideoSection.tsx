import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef   = useRef<HTMLVideoElement>(null)

  // Scroll-based parallax for the content block
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 0.4], [60, 0])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1])

  return (
    <section
      ref={sectionRef}
      id="cinematic"
      className="relative w-full h-screen overflow-hidden bg-black"
      aria-label="This is more than a move"
    >
      {/* ── Background video ──────────────────────────── */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src="/videos/real-estate.mp4" type="video/mp4" />
      </video>

      {/* ── Dark overlay ──────────────────────────────── */}
      <div className="absolute inset-0 bg-black/45 pointer-events-none" />

      {/* ── Content — scroll-driven fade + rise ──────── */}
      <motion.div
        className="relative h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-5xl z-30"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <p className="text-[#d4af37] text-xs tracking-[0.35em] uppercase mb-5 font-medium">
          A New Beginning
        </p>

        <h2
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6"
        >
          This is more<br />than a move.
        </h2>

        <p
          className="text-white/75 text-xl md:text-2xl font-light tracking-wide max-w-lg"
        >
          It's your next chapter.
        </p>
      </motion.div>

      {/* ── Scroll cue ────────────────────────────────── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30"
        style={{ opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0]) }}
        aria-hidden="true"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  )
}
