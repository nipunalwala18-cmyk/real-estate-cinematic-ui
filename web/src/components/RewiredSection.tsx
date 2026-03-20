import { useEffect, useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const steps = [
  { num: '01', title: 'Talk to a Real Human.', desc: 'We match you with an expert who actually listens.' },
  { num: '02', title: 'Get Clarity.', desc: "We define what you really need, not just what's available." },
  { num: '03', title: 'Move Forward.', desc: 'We find what fits — and make it happen.' },
]

const EASE = [0.22, 0.61, 0.36, 1] as [number, number, number, number]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: EASE },
  }),
}

// Main curved path: starts bottom-left (near headline), sweeps to top-right (near steps)
const PATH_D  = 'M 60,260 C 200,260 300,60 600,120 S 900,200 1140,80'
const PATH_LEN = 1300

export default function RewiredSection() {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const pathRef     = useRef<SVGPathElement>(null)
  const dotRef      = useRef<SVGGElement>(null)
  // Shapes
  const triRef      = useRef<SVGPolygonElement>(null)
  const circleRef   = useRef<SVGCircleElement>(null)
  const rectRef     = useRef<SVGRectElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path   = pathRef.current
      const dot    = dotRef.current
      const tri    = triRef.current
      const circle = circleRef.current
      const rect   = rectRef.current
      if (!path || !dot || !tri || !circle || !rect) return

      const ST = {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: 1.2,
      }

      // ── Arrow path draw ───────────────────────────────
      gsap.set(path, { strokeDasharray: PATH_LEN, strokeDashoffset: PATH_LEN, opacity: 0 })
      gsap.to(path, { strokeDashoffset: 0, opacity: 1, ease: 'none', scrollTrigger: ST })

      // ── Dot travels along path ────────────────────────
      gsap.set(dot, { opacity: 0 })
      gsap.to(dot, {
        opacity: 1,
        motionPath: {
          path, align: path,
          autoRotate: true,
          alignOrigin: [0.5, 0.5],
          start: 0, end: 1,
        },
        ease: 'none',
        scrollTrigger: ST,
      })

      // ── Triangle: near start, drifts diagonally + rotates ──
      gsap.set(tri, { opacity: 0, transformOrigin: 'center' })
      gsap.to(tri, {
        opacity: 0.18,
        x: 80,
        y: -60,
        rotation: 22,
        ease: 'none',
        scrollTrigger: ST,
      })

      // ── Circle: trails behind dot, floats vertically + pulses ──
      gsap.set(circle, { opacity: 0, transformOrigin: 'center' })
      gsap.to(circle, {
        opacity: 0.15,
        y: -40,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { ...ST, end: 'bottom 50%' },
      })

      // ── Rectangle: slow parallax, slight horizontal drift + rotation ──
      gsap.set(rect, { opacity: 0, transformOrigin: 'center' })
      gsap.to(rect, {
        opacity: 0.12,
        x: -50,
        rotation: 8,
        ease: 'none',
        scrollTrigger: { ...ST, scrub: 2.5 }, // slower = deeper parallax
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-24 md:py-36 px-8 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* ── Full-section SVG canvas ────────────────────── */}
      <svg
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <filter id="soft-blur">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* ── Rectangle — top-right, slow parallax ──────── */}
        <rect
          ref={rectRef}
          x="900" y="30"
          width="120" height="60"
          rx="4"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
          opacity="0"
          filter="url(#soft-blur)"
        />

        {/* ── Circle — mid section, trails dot ─────────── */}
        <circle
          ref={circleRef}
          cx="580" cy="200"
          r="48"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
          opacity="0"
          filter="url(#soft-blur)"
        />

        {/* ── Triangle — near path start, bottom-left ───── */}
        <polygon
          ref={triRef}
          points="80,310 130,230 180,310"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
          opacity="0"
          filter="url(#soft-blur)"
        />

        {/* ── Main curved arrow path ─────────────────────── */}
        <path
          ref={pathRef}
          d={PATH_D}
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0"
        />

        {/* ── Travelling dot ────────────────────────────── */}
        <g ref={dotRef} opacity="0">
          <circle r="4" fill="#d4af37" />
          <circle r="8" fill="#d4af37" opacity="0.2" />
        </g>
      </svg>

      {/* ── Content grid ──────────────────────────────── */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start z-10">

        {/* Left: headline + CTA */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-start gap-8"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="font-display text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
          >
            <span className="font-bold text-black block">Real Estate,</span>
            <span className="font-light text-black/30 block">Rewired.</span>
          </motion.h2>

          <motion.a
            variants={fadeUp}
            custom={1}
            href="#listings"
            className="inline-flex items-center gap-3 bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-zinc-800 transition-colors duration-300"
          >
            Start Your Search
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Right: steps */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-black/40 text-xs tracking-widest uppercase mb-6"
          >
            Steps:
          </motion.p>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeUp}
              custom={i + 1}
              className="flex gap-6 py-6"
            >
              <span className="text-black/25 text-xs font-mono mt-1 w-5 flex-shrink-0">
                {step.num}
              </span>
              <p className="text-base md:text-lg leading-relaxed">
                <span className="font-semibold text-black">{step.title} </span>
                <span className="font-normal text-black/35">{step.desc}</span>
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
