import { motion, type Variants } from 'framer-motion'
import Tile from './Tile'

// Single shared background image shown across all arrow cutouts
const BG_IMAGE = '/images/building.jpg'

const TILE_COUNT = 5

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.05,
    },
  },
}

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

export default function ArrowTilesSection() {
  return (
    <section
      className="relative bg-white py-20 md:py-32 overflow-hidden"
      aria-label="This isn't just about real estate"
    >
      {/* ── Headline ──────────────────────────────────────── */}
      <motion.div
        className="text-center mb-14 md:mb-20 px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="font-display inline text-3xl md:text-5xl lg:text-[3.25rem] leading-tight tracking-tight">
          <span className="font-bold text-black">This isn't just </span>
          <span className="font-light text-black/30">about real estate.</span>
        </h2>
      </motion.div>

      {/* ── Chevron tiles ─────────────────────────────────── */}
      <div className="flex justify-center px-4 md:px-8">
        <motion.div
          className="flex items-center overflow-x-auto md:overflow-visible no-scrollbar"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {Array.from({ length: TILE_COUNT }).map((_, i) => (
            <Tile
              key={i}
              index={i}
              total={TILE_COUNT}
              bgImage={BG_IMAGE}
            />
          ))}
        </motion.div>
      </div>

      {/* ── Body text ─────────────────────────────────────── */}
      <motion.div
        className="text-center mt-14 md:mt-20 px-6 max-w-xl mx-auto"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
      >
        <p className="text-base md:text-lg leading-relaxed">
          <span className="font-semibold text-black">
            It's about identity. Progress. Getting unstuck.{' '}
          </span>
          <span className="font-semibold text-black">
            You're not just looking for a place.{' '}
          </span>
          <span className="font-normal text-black/35">
            You're looking for a life. That's what we help you find.
          </span>
        </p>
      </motion.div>
    </section>
  )
}
