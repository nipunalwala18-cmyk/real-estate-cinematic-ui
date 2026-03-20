import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Cinematic scroll-driven hero — 7 stages:
 * 1. Static: text centered, building in bg
 * 2. Scroll starts: text drifts up, building zooms in
 * 3. Focus: text exits top, building fills frame
 * 4. Cloud overlay rises from bottom
 * 5. CTA "Book Now" fades in behind clouds
 * 6. Clouds blend to white
 * 7. White fades into next section
 */
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const buildingRef  = useRef<HTMLDivElement>(null)
  const textRef      = useRef<HTMLDivElement>(null)
  const cloudRef     = useRef<HTMLDivElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)
  const whiteRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pin = containerRef.current!
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: '+=400%',          // 5× viewport of scroll distance
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      })

      // ── Stage 2: text drifts up, building zooms ──────
      tl.to(textRef.current, {
        y: '-30vh',
        opacity: 0.6,
        ease: 'power2.out',
        duration: 1,
      }, 0)

      tl.to(buildingRef.current, {
        scale: 1.18,
        ease: 'power2.out',
        duration: 1,
      }, 0)

      // ── Stage 3: text fully exits ─────────────────────
      tl.to(textRef.current, {
        y: '-55vh',
        opacity: 0,
        ease: 'power2.inOut',
        duration: 0.6,
      }, 0.8)

      tl.to(buildingRef.current, {
        scale: 1.28,
        ease: 'none',
        duration: 0.6,
      }, 0.8)

      // ── Stage 4: cloud rises ──────────────────────────
      tl.fromTo(cloudRef.current,
        { y: '100%', opacity: 0 },
        { y: '0%',   opacity: 1, ease: 'power2.inOut', duration: 1.2 },
        1.2
      )

      // Building fades behind clouds
      tl.to(buildingRef.current, {
        opacity: 0.15,
        ease: 'power2.inOut',
        duration: 0.8,
      }, 1.6)

      // ── Stage 5: CTA fades in ─────────────────────────
      tl.fromTo(ctaRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.7 },
        2.0
      )

      // ── Stage 6: white overlay ────────────────────────
      tl.to(whiteRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 1,
      }, 2.8)

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    // Outer wrapper — ScrollTrigger pins this
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">

      {/* ── Building background ───────────────────────── */}
      <div
        ref={buildingRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ transformOrigin: 'center center' }}
      >
        <img
          src="/images/building.jpg"
          alt="Luxury modern property"
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50" />
      </div>

      {/* ── Stage 1–3: Hero text ──────────────────────── */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 will-change-transform"
      >
        <p className="text-[#d4af37] text-xs tracking-[0.35em] uppercase mb-5 font-medium">
          Premium Real Estate
        </p>
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight"
        >
          Find Your<br />Dream Property
        </h1>
        <p className="text-white/70 text-lg md:text-xl font-light mt-6 tracking-wide max-w-md">
          Experience real estate like never before.
        </p>
      </div>

      {/* ── Stage 4: Cloud / fog overlay ─────────────── */}
      <div
        ref={cloudRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ opacity: 0 }}
      >
        {/* Layered gradients simulate rising cloud/fog */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/30" />
        {/* Soft noise texture for organic feel */}
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '256px 256px',
          }}
        />
      </div>

      {/* ── Stage 5: CTA ─────────────────────────────── */}
      <div
        ref={ctaRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ opacity: 0 }}
      >
        <p className="text-black/40 text-xs tracking-[0.35em] uppercase mb-6 font-medium">
          Your next chapter awaits
        </p>
        <h2
          className="font-display text-4xl md:text-6xl font-bold text-black mb-10 tracking-tight"
        >
          Begin Your Search
        </h2>
        <a
          href="#listings"
          className="pointer-events-auto inline-flex items-center gap-3 bg-black text-white font-semibold px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-zinc-800 transition-colors duration-300"
        >
          Book Now
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* ── Stage 6: White fade-out ───────────────────── */}
      <div
        ref={whiteRef}
        className="absolute inset-0 bg-white pointer-events-none"
        style={{ opacity: 0 }}
      />


    </div>
  )
}
