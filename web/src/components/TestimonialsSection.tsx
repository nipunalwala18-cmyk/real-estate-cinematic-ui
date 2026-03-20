import { useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'

interface Testimonial {
  quote: string
  highlight: string   // the part rendered in bold black
  name: string
  role: string
  avatar: string      // initials fallback
  accentColor: string // subtle card accent
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'They didn\'t just find us a house.',
    highlight: 'They found us a life.',
    name: 'Sarah & James M.',
    role: 'First-time buyers, Austin TX',
    avatar: 'SJ',
    accentColor: '#f5f5f5',
  },
  {
    quote: 'I\'d been stuck for two years.',
    highlight: 'One conversation changed everything.',
    name: 'Marcus T.',
    role: 'Relocated from NYC',
    avatar: 'MT',
    accentColor: '#f5f5f5',
  },
  {
    quote: 'No pressure. No noise.',
    highlight: 'Just clarity — finally.',
    name: 'Priya K.',
    role: 'Investment property buyer',
    avatar: 'PK',
    accentColor: '#f5f5f5',
  },
]

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.14,
      ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number],
    },
  }),
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Subtle parallax on the headline
  const headlineY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section
      ref={sectionRef}
      className="bg-white py-24 md:py-36 px-8 md:px-16 lg:px-24 overflow-hidden"
      aria-label="Client testimonials"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Section label ─────────────────────────────── */}
        <motion.p
          className="text-black/30 text-xs tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Real Stories
        </motion.p>

        {/* ── Headline ──────────────────────────────────── */}
        <motion.div
          style={{ y: headlineY }}
          className="mb-16 md:mb-24 max-w-2xl"
        >
          <motion.h2
            className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <span className="font-bold text-black">We don't just find homes.</span>
            <br />
            <span className="font-light text-black/30">We change how you move.</span>
          </motion.h2>
        </motion.div>

        {/* ── Cards grid ────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </motion.div>

        {/* ── Bottom stat strip ─────────────────────────── */}
        <motion.div
          className="mt-20 md:mt-28 grid grid-cols-3 gap-8 pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {[
            { value: '2,400+', label: 'Families placed' },
            { value: '97%', label: 'Client satisfaction' },
            { value: '14 days', label: 'Avg. time to clarity' },
          ].map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-display font-bold text-3xl md:text-4xl text-black tracking-tight">
                {stat.value}
              </p>
              <p className="text-black/35 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

// ─── Card ────────────────────────────────────────────────────────────────────

function TestimonialCard({ testimonial: t, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.article
      variants={cardVariants}
      custom={index}
      className="group relative bg-[#f7f7f7] rounded-2xl p-8 flex flex-col justify-between min-h-[280px] hover:bg-[#f0f0f0] transition-colors duration-300 cursor-default"
    >
      {/* Quote mark */}
      <span
        className="absolute top-6 right-8 font-display text-7xl text-black/6 leading-none select-none"
        aria-hidden="true"
      >
        "
      </span>

      {/* Quote text */}
      <div className="flex-1">
        <p className="text-xl md:text-2xl leading-snug tracking-tight mb-3">
          <span className="font-light text-black/40">{t.quote} </span>
          <span className="font-bold text-black">{t.highlight}</span>
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 mt-8 pt-6">
        {/* Avatar circle */}
        <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-semibold tracking-wide">{t.avatar}</span>
        </div>
        <div>
          <p className="text-black font-semibold text-sm">{t.name}</p>
          <p className="text-black/35 text-xs mt-0.5">{t.role}</p>
        </div>
      </div>
    </motion.article>
  )
}
