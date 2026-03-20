import { useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: EASE } }),
}

const NAV_LINKS = ['Search', 'Agents', 'Join', 'About Us', 'Agent Portal']
const SOCIAL_LINKS = ['Facebook', 'Instagram', 'Youtube', 'Linkedin']

export default function Footer() {
  const [email, setEmail] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <footer className="bg-[#0b0f0f] overflow-hidden" aria-label="Footer">

      {/* ── Main grid ─────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-24 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">

          {/* ── Left: Newsletter + Contact ──────────────── */}
          <div className="flex flex-col gap-14">

            {/* Newsletter */}
            <motion.div
              className="flex flex-col gap-6"
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug">
                Subscribe to our Newsletter!
              </h2>

              {/* Input row */}
              <div className="relative flex items-center max-w-sm">
                <input
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter address"
                  className="w-full bg-transparent text-white text-sm placeholder-white/30 pb-3 pr-10 focus:outline-none border-b border-white/20 focus:border-white/50 transition-colors duration-300"
                />
                <motion.button
                  type="button"
                  aria-label="Subscribe"
                  className="absolute right-0 bottom-3 text-white/50 hover:text-white transition-colors duration-200"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setEmail('')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>

            {/* Contact info */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-8"
              variants={fadeUp}
              custom={0.15}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="flex flex-col gap-2">
                <span className="text-white/40 text-xs uppercase tracking-widest">Head Office</span>
                <p className="text-white text-sm leading-relaxed">
                  5 West 37th Street, 12th Floor,<br />New York, NY 10018
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white/40 text-xs uppercase tracking-widest">Email Us</span>
                <a
                  href="mailto:hello@findrealestate.com"
                  className="text-white text-sm hover:text-[#d4af37] transition-colors duration-200"
                >
                  hello@findrealestate.com
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white/40 text-xs uppercase tracking-widest">Call Us</span>
                <a
                  href="tel:+12129949965"
                  className="text-white text-sm hover:text-[#d4af37] transition-colors duration-200"
                >
                  +1 212 994 9965
                </a>
              </div>
            </motion.div>

          </div>

          {/* ── Right: Nav + Social ─────────────────────── */}
          <div className="flex justify-start md:justify-end gap-20 md:gap-24">

            {/* Nav */}
            <motion.nav
              className="flex flex-col gap-3"
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              aria-label="Footer navigation"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-white text-lg font-medium hover:text-white/60 transition-colors duration-200"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: EASE }}
                  whileHover={{ x: 4 }}
                >
                  {link}
                </motion.a>
              ))}
            </motion.nav>

            {/* Social */}
            <motion.div
              className="flex flex-col gap-3"
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {SOCIAL_LINKS.map((s, i) => (
                <motion.a
                  key={s}
                  href="#"
                  className="text-white/50 text-sm hover:text-white transition-colors duration-200"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: EASE }}
                  whileHover={{ x: 3 }}
                >
                  {s}
                </motion.a>
              ))}
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Giant FIND wordmark ────────────────────────── */}
      <div className="overflow-hidden">
        <motion.p
          className="font-display font-black text-white leading-none select-none px-4 md:px-8"
          style={{ fontSize: 'clamp(80px, 18vw, 260px)', lineHeight: 0.88 }}
          initial={{ opacity: 0, y: '40%' }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        >
          FIND
        </motion.p>
      </div>

      {/* ── Bottom bar ────────────────────────────────── */}
      <motion.div
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="text-white/25 text-xs">
          © {new Date().getFullYear()} Find Your Real Estate. All rights reserved.
        </p>
        <p className="text-white/25 text-xs">
          Privacy Policy · Terms of Use
        </p>
      </motion.div>

    </footer>
  )
}
