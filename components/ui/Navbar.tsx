'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personal } from '@/data/portfolio'

const links = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = links.map((l) => l.href.replace('#', ''))
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s)
        if (el && window.scrollY >= el.offsetTop - 180) {
          setActive(s)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-b-2 border-ink/10 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" aria-label="Home" className="group flex items-center gap-3">
            <div className="w-9 h-9 bg-ink text-cream flex items-center justify-center font-serif font-black text-sm rotate-0 group-hover:rotate-3 transition-transform duration-300">
              {personal.initials}
            </div>
            <span className="font-serif font-bold text-sm hidden sm:block tracking-wide text-ink/80 group-hover:text-ink transition-colors">
              {personal.name}
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const id = link.href.replace('#', '')
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-xs tracking-widest uppercase hand-underline ${
                    active === id ? 'active text-rust' : 'text-ink/60 hover:text-ink'
                  } transition-colors`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* CTA */}
          <a
            href="mailto:jordan@vale.studio"
            className="hidden md:inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase bg-ink text-cream px-5 py-2.5 hover:bg-rust transition-colors duration-300"
          >
            Hire me
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
              className="block w-6 h-0.5 bg-ink origin-center"
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
              className="block w-6 h-0.5 bg-ink"
            />
            <motion.span
              animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
              className="block w-6 h-0.5 bg-ink origin-center"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center gap-10"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-serif text-5xl font-black text-ink hover:text-rust transition-colors italic"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="mailto:jordan@vale.studio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-4 font-mono text-sm bg-ink text-cream px-8 py-3 tracking-widest uppercase hover:bg-rust transition-colors"
            >
              Hire me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
