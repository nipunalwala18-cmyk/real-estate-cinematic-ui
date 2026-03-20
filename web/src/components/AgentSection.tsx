import { useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, delay: i * 0.14, ease: EASE },
  }),
}

export default function AgentSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '-80px'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-36 px-8 md:px-16 lg:px-24 overflow-hidden" aria-label="Join the movement">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-16 items-start mb-10 md:mb-14">
          <motion.p className="text-black/40 text-xs tracking-widest uppercase pt-1" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6, ease: EASE }}>
            For Agents
          </motion.p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-[3.25rem] leading-tight tracking-tight">
            <motion.span className="font-bold text-black inline-block" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, ease: EASE }}>
              {"Don't Rent Your Career. "}
            </motion.span>
            <motion.span className="font-light text-black/30 inline-block" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, delay: 0.18, ease: EASE }}>
              Own It.
            </motion.span>
          </h2>
        </div>
        <motion.div className="group relative w-full overflow-hidden mb-20 md:mb-28" style={{ maxHeight: '380px', borderRadius: 4 }} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, delay: 0.1, ease: EASE }}>
          <motion.div className="w-full will-change-transform" style={{ y: bgY, scale: bgScale }}>
            <img src="/images/tile-3.jpg" alt="Luxury property aerial view" className="w-full object-cover transition-[filter,transform] duration-700 ease-out group-hover:scale-105 group-hover:brightness-110" style={{ height: '420px' }} loading="lazy" />
          </motion.div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500 pointer-events-none" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div className="group w-full aspect-[4/5] overflow-hidden bg-zinc-100" style={{ borderRadius: 4 }} initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: EASE }}>
            <img src="/images/tile-1.jpg" alt="FIND real estate agent" className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-105 group-hover:brightness-110" loading="lazy" />
          </motion.div>
          <motion.div className="flex flex-col gap-6" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <motion.p variants={fadeUp} custom={0} className="text-base md:text-lg leading-relaxed">
              <span className="font-bold text-black">At FIND, our agents do not just work for the brand - they own a part of it. </span>
              <span className="font-normal text-black/35">We give top performers real equity, so they are invested in more than just your transaction - they are invested in your outcome.</span>
            </motion.p>
            <motion.p variants={fadeUp} custom={1} className="text-base md:text-lg leading-relaxed text-black/35">
              You are not just here to close deals - you are building a career, a life, a legacy.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <a href="#contact" className="inline-flex items-center gap-3 bg-black text-white text-sm font-medium px-7 py-3.5 rounded-full hover:bg-zinc-800 transition-colors duration-300 mt-2">
                Join The Movement
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
