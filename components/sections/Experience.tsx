'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { experience } from '@/data/portfolio'
import { slideUp, staggerWrap, staggerChild, pathDraw } from '@/lib/animations'
import { Plus, Minus } from 'lucide-react'

function TimelineConnector({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 40 80" className="w-10 h-20 mx-auto" aria-hidden="true">
      <motion.line
        x1="20" y1="0" x2="20" y2="80"
        stroke={active ? '#C4522A' : '#D4C9B0'}
        strokeWidth="2"
        strokeDasharray="4 3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6 }}
      />
    </svg>
  )
}

function ExperienceItem({ item, index, isLast }: { item: typeof experience[0]; index: number; isLast: boolean }) {
  const [open, setOpen] = useState(index === 0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div ref={ref} variants={staggerChild} className="relative">
      <motion.div
        className={`border-2 transition-colors duration-300 ${
          open ? 'border-ink bg-cream' : 'border-ink/20 bg-cream-dark hover:border-ink/50'
        }`}
      >
        {/* Header row — clickable */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between p-6 lg:p-8 text-left group"
          aria-expanded={open}
        >
          <div className="flex items-start gap-6">
            {/* Year badge */}
            <div className={`font-mono text-xs tracking-widest border px-3 py-1.5 flex-shrink-0 mt-0.5 transition-colors ${
              open ? 'border-rust text-rust bg-rust/5' : 'border-ink/20 text-ink/40'
            }`}>
              {item.period.split(' — ')[0]}
            </div>

            {/* Title block */}
            <div>
              <div className="font-mono text-xs tracking-widest uppercase text-ink/40 mb-1">
                {item.type}
              </div>
              <h3 className={`font-serif font-black text-2xl sm:text-3xl transition-colors ${
                open ? 'text-ink' : 'text-ink/70 group-hover:text-ink'
              }`}>
                {item.role}
              </h3>
              <p className={`font-mono text-sm transition-colors ${open ? 'text-rust' : 'text-ink/40'}`}>
                @ {item.company}
              </p>
            </div>
          </div>

          {/* Toggle icon */}
          <motion.div
            className={`w-9 h-9 border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
              open ? 'border-rust text-rust' : 'border-ink/20 text-ink/40'
            }`}
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {open ? <Minus size={14} /> : <Plus size={14} />}
          </motion.div>
        </button>

        {/* Expandable bullets */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-6 lg:px-8 pb-8 border-t-2 border-ink/10 pt-6">
                <ul className="space-y-4" role="list">
                  {item.bullets.map((bullet, bi) => (
                    <motion.li
                      key={bi}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: bi * 0.1, duration: 0.4 }}
                      className="flex items-start gap-4 font-sans text-sm text-ink/60 leading-relaxed"
                    >
                      <span className="font-serif text-rust text-lg leading-none mt-0.5 flex-shrink-0">→</span>
                      {bullet}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Connector between items */}
      {!isLast && (
        <div className="flex justify-start pl-[4.5rem]">
          <TimelineConnector active={open} />
        </div>
      )}
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="py-32 px-6 lg:px-10 bg-cream relative overflow-hidden">
      {/* Corner flourish SVG */}
      <svg
        className="absolute top-12 right-12 w-32 h-32 text-bone opacity-60 hidden lg:block"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <motion.path
          d="M 10 50 Q 50 10 90 50 Q 50 90 10 50 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 3"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.circle cx="50" cy="50" r="4" fill="currentColor"
          initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 1.5 }}
        />
      </svg>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={slideUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs text-rust tracking-widest uppercase">§ 04</span>
          <div className="flex-1 h-px bg-ink/10" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-serif font-black text-5xl sm:text-6xl text-ink"
          >
            Where I&apos;ve<br />
            <em className="italic text-rust">been.</em>
          </motion.h2>
          <motion.p
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-sans text-sm text-ink/50 max-w-xs leading-relaxed"
          >
            A quick view of the path from trainee developer to owning full-stack features, APIs, debugging, and production delivery.
          </motion.p>
        </div>

        {/* Accordion timeline */}
        <motion.div
          variants={staggerWrap}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-4xl"
        >
          {experience.map((item, i) => (
            <ExperienceItem key={item.company} item={item} index={i} isLast={i === experience.length - 1} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
