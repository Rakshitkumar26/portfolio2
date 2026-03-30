'use client'

import { motion } from 'framer-motion'
import { marqueeItems } from '@/data/portfolio'

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems]

  return (
    <div className="border-y-2 border-ink bg-ink overflow-hidden py-4 relative">
      <motion.div
        className="flex whitespace-nowrap gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`font-serif text-base tracking-wide flex-shrink-0 ${
              item === '✦' ? 'text-rust text-lg' : 'text-cream/80 italic'
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
