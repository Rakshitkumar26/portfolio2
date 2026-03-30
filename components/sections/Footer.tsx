'use client'

import { motion } from 'framer-motion'
import { personal } from '@/data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-ink bg-ink text-cream py-12 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-cream/30 flex items-center justify-center">
            <span className="font-serif font-black text-base">{personal.initials}</span>
          </div>
          <div>
            <div className="font-serif font-bold text-cream">{personal.name}</div>
            <div className="font-mono text-xs text-cream/40 tracking-widest">{personal.availability}</div>
          </div>
        </div>

        {/* Center quote */}
        <motion.p
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="font-serif italic text-sm text-cream/50 text-center max-w-xs hidden md:block"
        >
          &ldquo;Craft over clutter.&rdquo;
        </motion.p>

        {/* Copyright */}
        <div className="text-right">
          <p className="font-mono text-xs text-cream/40 tracking-widest">
            © {year} {personal.name}
          </p>
          <p className="font-mono text-xs text-cream/20 mt-1">
            Built with Next.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
