import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

const SERVICE_CARDS = [
  {
    title: 'Mortgage\nServices',
    desc: 'Competitive rates and expert guidance to finance your dream home.',
    image: '/images/tile-1.jpg',
  },
  {
    title: 'Property\nManagement',
    desc: 'Let us handle the details so you can enjoy the rewards.',
    image: '/images/tile-2.jpg',
  },
  {
    title: 'Construction\n& Real Estate\nDevelopment',
    desc: 'From ground-up builds to full renovations — we develop with purpose.',
    image: '/images/tile-4.jpg',
  },
]

const supportLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, ease: EASE } },
}
const supportRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.75, delay: 0.12, ease: EASE } },
}

export default function ServicesSection() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="bg-[#0d1010] py-24 md:py-32 px-6 md:px-12 lg:px-20" aria-label="Services">

      {/* ── Support block ─────────────────────────────── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-20 md:mb-28">

        <motion.div
          className="flex flex-col gap-8"
          variants={supportLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="text-2xl md:text-3xl font-semibold leading-snug">
            <span className="text-white">
              Our certified agents guide you through every stage of real estate{' '}
            </span>
            <span className="text-white/35">
              with expert knowledge and reliable support.
            </span>
          </p>
          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white text-sm font-medium px-6 py-3 rounded-full ring-1 ring-white/30 hover:bg-white hover:text-black transition-all duration-300"
            >
              Get Started with FIND
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-8 md:pt-4"
          variants={supportRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
            <span className="font-bold text-white">Support<br />Beyond </span>
            <span className="font-light text-white/30">Buying<br />and Selling</span>
          </h2>
          <p className="text-base leading-relaxed">
            <span className="text-white font-medium">
              The real estate market never stands still — and neither do we.{' '}
            </span>
            <span className="text-white/35">
              Our experts offer continued support beyond the sale, helping you maximize your investment.
            </span>
          </p>
          <div>
            <a
              href="#listings"
              className="inline-flex items-center gap-2 bg-white text-black text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#d4af37] transition-colors duration-300"
            >
              Discover Our Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>

      </div>

      {/* ── Expanding service cards ────────────────────── */}
      <motion.div
        className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        style={{ height: 'clamp(320px, 42vw, 480px)' }}
      >
        {SERVICE_CARDS.map((card, i) => (
          <ServiceCard
            key={card.title}
            card={card}
            index={i}
            active={active === i}
            anyActive={active !== null}
            onEnter={() => setActive(i)}
            onLeave={() => setActive(null)}
          />
        ))}
      </motion.div>

    </section>
  )
}

// ─── Card ────────────────────────────────────────────────────────────────────

interface CardData { title: string; desc: string; image: string }

interface ServiceCardProps {
  card: CardData
  index: number
  active: boolean
  anyActive: boolean
  onEnter: () => void
  onLeave: () => void
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.15, ease: EASE },
  }),
}

function ServiceCard({ card, index, active, anyActive, onEnter, onLeave }: ServiceCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      className="relative overflow-hidden cursor-pointer flex-shrink-0 md:h-full h-[200px]"
      style={{ borderRadius: 20 }}
      animate={{
        flex: active ? 2.5 : anyActive ? 0.75 : 1,
        borderRadius: 20,
      }}
      transition={{ duration: 0.5, ease: EASE }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={onEnter}
    >
      {/* Background image */}
      <motion.img
        src={card.image}
        alt={card.title.replace(/\n/g, ' ')}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        draggable={false}
        animate={{ scale: active ? 1.06 : 1 }}
        transition={{ duration: 0.55, ease: EASE }}
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0"
        animate={{ backgroundColor: active ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.55)' }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6 z-10">

        {/* Title */}
        <motion.h3
          className="font-display font-bold text-white leading-tight whitespace-pre-line"
          animate={{ fontSize: active ? '1.75rem' : '1.35rem' }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {card.title}
        </motion.h3>

        {/* Desc + CTA — only visible when active */}
        <motion.div
          className="flex flex-col gap-4"
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {card.desc && (
            <p className="text-white/70 text-sm leading-relaxed max-w-[240px]">
              {card.desc}
            </p>
          )}
          <div>
            <a
              href="#listings"
              className="inline-flex items-center gap-2 text-white text-xs font-semibold px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-sm hover:bg-white hover:text-black transition-all duration-300"
            >
              Learn More
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>

      </div>
    </motion.div>
  )
}
