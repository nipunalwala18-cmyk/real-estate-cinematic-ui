import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home',     href: '#hero' },
  { label: 'Listings', href: '#listings' },
  { label: 'Contact',  href: '#contact' },
]

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1]

// Sections with dark backgrounds — navbar stays light-on-dark
const DARK_SECTION_IDS = ['hero', 'cinematic']

export default function Navbar() {
  const [visible,  setVisible]  = useState(true)
  const [onDark,   setOnDark]   = useState(true)   // true = over dark bg
  const [open,     setOpen]     = useState(false)
  const lastScrollY = useRef(0)
  const ticking    = useRef(false)

  // ── Scroll direction detection ──────────────────────
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const current = window.scrollY
        // Always show at very top
        if (current < 60) {
          setVisible(true)
        } else {
          setVisible(current < lastScrollY.current)
        }
        lastScrollY.current = current
        ticking.current = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Dark/light context detection ───────────────────
  useEffect(() => {
    const checkSection = () => {
      const navH = 80
      for (const id of DARK_SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= navH && rect.bottom > navH) {
          setOnDark(true)
          return
        }
      }
      setOnDark(false)
    }
    window.addEventListener('scroll', checkSection, { passive: true })
    checkSection()
    return () => window.removeEventListener('scroll', checkSection)
  }, [])

  const isDark = onDark

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      animate={{ y: visible ? 0 : '-120%', opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.38, ease: EASE }}
    >
      <nav
        className={`w-full max-w-5xl rounded-2xl px-5 h-14 flex items-center justify-between transition-all duration-300 ${
          isDark
            ? 'bg-black/40 backdrop-blur-md'
            : 'bg-white/90 backdrop-blur-md'
        }`}
      >
        {/* Logo */}
        <a
          href="#hero"
          className={`font-display text-base font-bold tracking-tight transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-black'
          }`}
        >
          Find<span className="text-[#d4af37]">Your</span>RealEstate
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  isDark
                    ? 'text-white/70 hover:text-white'
                    : 'text-black/60 hover:text-black'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#listings"
              className={`text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-300 ${
                isDark
                  ? 'bg-white text-black hover:bg-[#d4af37]'
                  : 'bg-black text-white hover:bg-zinc-800'
              }`}
            >
              Get Started
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block w-5 h-0.5 transition-all duration-300 origin-center ${
                isDark ? 'bg-white' : 'bg-black'
              } ${
                i === 0 && open ? 'rotate-45 translate-y-2' :
                i === 1 && open ? 'opacity-0 scale-x-0' :
                i === 2 && open ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          ))}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute top-[4.5rem] left-4 right-4 max-w-5xl mx-auto rounded-2xl overflow-hidden bg-white/95 backdrop-blur-md"
            initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
            transition={{ duration: 0.22, ease: EASE }}
            style={{ transformOrigin: 'top' }}
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-black/70 hover:text-black text-sm tracking-wide"
              >
                {l.label}
              </a>
            ))}
            <div className="px-6 pb-5 pt-1">
              <a
                href="#listings"
                onClick={() => setOpen(false)}
                className="inline-block bg-black text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-zinc-800 transition-colors duration-300"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
