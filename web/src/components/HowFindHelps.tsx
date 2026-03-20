import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

interface Card {
  num: string
  title: string
  desc: string
  image: string
}

const CARDS: Card[] = [
  {
    num: '1',
    title: 'Buy',
    desc: 'Buy smarter with expert agents backed by mortgage, legal, and appraisal pros—dialed in to get you the best deal, fast. We\'ve done this over 10,000 times, and we know what wins.',
    image: '/images/tile-1.jpg',
  },
  {
    num: '2',
    title: 'Sell',
    desc: 'Sell faster and for more. Our agents use data-driven pricing, professional staging, and targeted marketing to attract serious buyers and close at the number you deserve.',
    image: '/images/tile-2.jpg',
  },
  {
    num: '3',
    title: 'Rent',
    desc: 'Find the right rental without the runaround. We match you with verified listings, handle the paperwork, and make sure you move in on your terms.',
    image: '/images/tile-3.jpg',
  },
]

export default function HowFindHelps() {
  return (
    <section aria-label="How FIND Can Help You">

      {/* ── Dark header ───────────────────────────────── */}
      <div className="bg-black px-8 md:px-16 lg:px-24 py-16 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">
          <p className="text-white/40 text-xs tracking-widest uppercase pt-1">Services</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
            <span className="font-bold text-white block">How FIND</span>
            <span className="font-light text-white/50 block">Can Help You</span>
          </h2>
        </div>
      </div>

      {/* ── Cards ─────────────────────────────────────── */}
      {CARDS.map((card) => (
        <ServiceCard key={card.title} card={card} />
      ))}

    </section>
  )
}

// ─── Single card ─────────────────────────────────────────────────────────────

function ServiceCard({ card }: { card: Card }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={ref}
      className="relative w-full overflow-hidden bg-black cursor-pointer select-none"
      style={{ height: '75vh', minHeight: '420px' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      // Mobile: toggle on tap
      onTap={() => setHovered((v) => !v)}
    >
      {/* ── Background image — slides up from bottom ── */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ y: '100%' }}
        animate={{ y: hovered ? '0%' : '100%' }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Dark overlay so text stays readable over image */}
        <div className="absolute inset-0 bg-black/55" />
      </motion.div>

      {/* ── Content layer ─────────────────────────────── */}
      <div className="relative h-full flex items-center px-8 md:px-16 lg:px-24 z-10">

        {/* Left: number + description */}
        <div className="w-1/4 flex flex-col gap-4">
          {/* Number circle */}
          <div className="w-7 h-7 rounded-full ring-1 ring-white/30 flex items-center justify-center">
            <span className="text-white/60 text-xs font-medium">{card.num}</span>
          </div>

          {/* Description */}
          <motion.p
            className="text-white/50 text-sm leading-relaxed max-w-[200px]"
            animate={{ opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.4 }}
          >
            {card.desc}
          </motion.p>
        </div>

        {/* Center: giant title + underline */}
        <div className="flex-1 flex flex-col items-center gap-3">
          <motion.h3
            className="font-display font-bold text-white leading-none"
            style={{ fontSize: 'clamp(5rem, 12vw, 10rem)' }}
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {card.title}
          </motion.h3>

          {/* Underline — grows left → right */}
          <div className="w-32 md:w-48 h-px bg-white/20 overflow-hidden">
            <motion.div
              className="h-full bg-white"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              style={{ originX: 0, transformOrigin: 'left' }}
            />
          </div>
        </div>

        {/* Right: arrow */}
        <div className="w-1/4 flex justify-end">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -20 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <svg
              className="text-white"
              style={{ width: 'clamp(2.5rem, 6vw, 5rem)', height: 'clamp(2.5rem, 6vw, 5rem)' }}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.div>
        </div>

      </div>

      {/* Bottom rule between cards */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/8 z-20" />
    </motion.div>
  )
}
