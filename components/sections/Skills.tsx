'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '@/data/portfolio'
import { SkillItem } from '@/data/portfolio'
import { slideUp, staggerWrap, staggerChild } from '@/lib/animations'

const categories = ['Craft', 'Frameworks', 'Design', 'Tooling'] as const

const categoryColors: Record<string, string> = {
  Craft: '#C4522A',
  Frameworks: '#C9922A',
  Design: '#5C7A5E',
  Tooling: '#3D3530',
}

function SkillRow({ skill, index }: { skill: SkillItem; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      variants={staggerChild}
      className="grid grid-cols-12 items-center gap-4 py-3 border-b border-ink/10 group hover:bg-ink/3 px-2 -mx-2 transition-colors"
    >
      {/* Index */}
      <span className="col-span-1 font-mono text-xs text-ink/30">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Name */}
      <span className="col-span-3 font-mono text-sm text-ink group-hover:text-rust transition-colors">
        {skill.label}
      </span>

      {/* Note */}
      <span className="col-span-2 font-mono text-xs text-ink/40 hidden sm:block">
        {skill.note}
      </span>

      {/* Progress bar */}
      <div className="col-span-5 sm:col-span-4 flex items-center gap-3">
        <div className="flex-1 h-2 bg-bone overflow-hidden">
          <motion.div
            className="h-full"
            style={{ backgroundColor: categoryColors[skill.category] }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
            transition={{ duration: 0.9, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left', backgroundColor: categoryColors[skill.category] }}
          />
        </div>
        <span className="font-mono text-xs text-ink/40 w-8 text-right flex-shrink-0">
          {skill.level}
        </span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="py-32 px-6 lg:px-10 bg-cream relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={slideUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs text-rust tracking-widest uppercase">§ 02</span>
          <div className="flex-1 h-px bg-ink/10" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-serif font-black text-5xl sm:text-6xl text-ink"
          >
            The<br />
            <em className="italic text-rust">Toolkit.</em>
          </motion.h2>
          <motion.p
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-sans text-sm text-ink/50 max-w-xs leading-relaxed"
          >
            A living catalogue of what I reach for. The number is self-assessed confidence, not a certification.
          </motion.p>
        </div>

        {/* Category legend */}
        <motion.div
          variants={staggerWrap}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap gap-4 mb-10"
        >
          {Object.entries(categoryColors).map(([cat, color]) => (
            <motion.div key={cat} variants={staggerChild} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
              <span className="font-mono text-xs text-ink/50 tracking-wider">{cat}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Table header */}
        <div className="grid grid-cols-12 items-center gap-4 pb-3 border-b-2 border-ink px-2 -mx-2 mb-2">
          <span className="col-span-1 font-mono text-xs text-ink/30 uppercase tracking-widest">#</span>
          <span className="col-span-3 font-mono text-xs text-ink/50 uppercase tracking-widest">Skill</span>
          <span className="col-span-2 font-mono text-xs text-ink/50 uppercase tracking-widest hidden sm:block">Note</span>
          <span className="col-span-5 sm:col-span-4 font-mono text-xs text-ink/50 uppercase tracking-widest">Proficiency</span>
        </div>

        {/* Skills by category */}
        {categories.map((cat) => {
          const catSkills = skills.filter((s) => s.category === cat)
          return (
            <div key={cat} className="mb-8">
              <div className="flex items-center gap-3 mb-1 mt-6">
                <div className="w-2 h-2" style={{ backgroundColor: categoryColors[cat] }} />
                <span className="font-mono text-xs tracking-widest uppercase" style={{ color: categoryColors[cat] }}>
                  {cat}
                </span>
              </div>
              <motion.div variants={staggerWrap} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
                {catSkills.map((skill, i) => (
                  <SkillRow key={skill.label} skill={skill} index={i} />
                ))}
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
