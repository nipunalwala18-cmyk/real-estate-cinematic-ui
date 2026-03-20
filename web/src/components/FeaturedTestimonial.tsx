import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

interface Review {
  image: string
  quote: string
  name: string
}

const REVIEWS: Review[] = [
  {
    image: '/images/tile-1.jpg',
    quote: '"Michael was a great realtor. Such a hard worker, dedicated to helping us find the perfect neighborhood, price point and home. He\'s a workaholic so he was available morning, noon and night. Tireless and dedicated. Would recommend him 100%!"',
    name: 'BERNADETTE HOGAN',
  },
  {
    image: '/images/tile-2.jpg',
    quote: '"From the first call to closing day, the team at FIND made everything feel effortless. They understood exactly what we needed and delivered beyond our expectations."',
    name: 'JAMES & SARAH M.',
  },
  {
    image: '/images/tile-3.jpg',
    quote: '"I had been searching for two years. One conversation with FIND changed everything. Within three weeks I had found my place."',
    name: 'MARCUS T.',
  },
  {
    image: '/images/tile-4.jpg',
    quote: '"No pressure, no noise — just clarity. The most professional real estate experience I\'ve ever had."',
    name: 'PRIYA K.',
  },
  {
    image: '/images/tile-5.jpg',
    quote: '"They don\'t just find you a house. They find you a life. That\'s the difference."',
    name: 'ELENA & DAVID R.',
  },
]

export default function FeaturedTestimonial() {
  const [active, setActive] = useState(0)
  const review = REVIEWS[active]

  return (
    <section
      className="bg-white py-24 md:py-36 px-8 md:px-16 lg:px-24 overflow-hidden"
      aria-label="Client testimonials"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Section headline ──────────────────────────── */}
        <motion.h2
          className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-16 md:mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="font-bold text-black">Don't Take </span>
          <span className="font-light text-black/30">Our Word for It.</span>
        </motion.h2>

        {/* ── Main testimonial layout ───────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Left: photo */}
          <AnimatePresence mode="wait">
            <motion.div
              key={review.image}
              className="w-full aspect-[4/5] overflow-hidden rounded-sm bg-zinc-100"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <img
                src={review.image}
                alt="Client testimonial"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>

          {/* Right: pagination + quote + attribution */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="flex flex-col gap-8"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              {/* Top row: numbered pagination + quote mark */}
              <div className="flex items-center justify-between">
                {/* Numbered circles */}
                <div className="flex items-center gap-2">
                  {REVIEWS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      aria-label={`Testimonial ${i + 1}`}
                      className={`w-7 h-7 rounded-full text-xs font-medium transition-all duration-300 flex items-center justify-center
                        ${i === active
                          ? 'bg-black text-white'
                          : 'bg-transparent text-black/40 ring-1 ring-black/20 hover:ring-black/50'
                        }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                {/* Large decorative quote mark */}
                <span
                  className="font-display text-6xl text-black/10 leading-none select-none"
                  aria-hidden="true"
                >
                  ,,
                </span>
              </div>



              {/* Quote */}
              <p className="font-display text-lg md:text-xl lg:text-2xl text-black/80 leading-relaxed font-light">
                {review.quote}
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-3 mt-2">
                <span className="text-black font-semibold text-xs tracking-widest uppercase">
                  {review.name}
                </span>
                <span className="text-black/25 text-xs">/</span>
                {/* 5 stars */}
                <div className="flex items-center gap-0.5" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  )
}
