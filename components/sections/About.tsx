'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personal } from '@/data/portfolio'
import { slideUp, slideLeft, slideRight, staggerWrap, staggerChild, pathDraw } from '@/lib/animations'
import { MapPin, Mail, Download } from 'lucide-react'

function DrawPath() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <svg ref={ref} viewBox="0 0 400 120" className="w-full text-rust/30" aria-hidden="true">
      <motion.path
        d="M 10 60 C 80 20, 140 100, 200 60 S 320 20, 390 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        variants={pathDraw}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      />
      <motion.circle
        cx="200" cy="60" r="4"
        fill="currentColor"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.9 }}
      />
    </svg>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-32 px-6 lg:px-10 bg-cream-dark relative overflow-hidden">
      {/* Ruled lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, #D4C9B0 39px, #D4C9B0 40px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section label */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs text-rust tracking-widest uppercase">§ 01</span>
          <div className="flex-1 h-px bg-ink/10" />
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left: big heading */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-5"
          >
            <h2 className="font-serif font-black text-5xl sm:text-6xl lg:text-7xl text-ink leading-tight mb-8">
              Systems<br />
              with<br />
              <em className="text-rust not-italic italic">clarity.</em>
            </h2>

            {/* Meta strip */}
            <div className="space-y-3 border-l-2 border-rust pl-5">
              <div className="flex items-center gap-3 font-mono text-sm text-ink/60">
                <MapPin size={13} className="text-rust flex-shrink-0" />
                {personal.location}
              </div>
              <div className="flex items-center gap-3 font-mono text-sm text-ink/60">
                <Mail size={13} className="text-rust flex-shrink-0" />
                <a href={`mailto:${personal.email}`} className="hover:text-rust transition-colors">
                  {personal.email}
                </a>
              </div>
            </div>

            {/* Resume button */}
            <motion.a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4, boxShadow: '4px 4px 0 #1A1208' }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 mt-8 font-mono text-xs tracking-widest uppercase border-2 border-ink text-ink px-5 py-3 hover:bg-ink hover:text-cream transition-all duration-300"
            >
              <Download size={13} />
              View Resume
            </motion.a>
          </motion.div>

          {/* Right: bio + illustrated stats */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-7"
          >
            {/* Bio */}
            <motion.div variants={staggerWrap} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              {personal.bio.map((para, i) => (
                <motion.p
                  key={i}
                  variants={staggerChild}
                  className="font-sans text-base text-ink/70 leading-relaxed mb-5"
                >
                  {para}
                </motion.p>
              ))}
            </motion.div>

            {/* Wave path decoration */}
            <div className="my-8">
              <DrawPath />
            </div>

            {/* Stats grid — paper-card style */}
            <motion.div
              variants={staggerWrap}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {personal.stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={staggerChild}
                  whileHover={{ y: -4, boxShadow: '4px 4px 0 #1A1208' }}
                  className="bg-cream border-2 border-ink p-4 text-center transition-shadow duration-200"
                >
                  <div className="font-serif font-black text-3xl text-ink leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-ink/40 tracking-widest uppercase leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width quote */}
        <motion.blockquote
          variants={slideUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-24 border-l-4 border-rust pl-8 max-w-3xl"
        >
          <p className="font-serif font-bold italic text-2xl sm:text-3xl text-ink/80 leading-snug">
            &ldquo;Useful product work starts when complex systems feel simple for the people relying on them.&rdquo;
          </p>
          <footer className="mt-4 font-mono text-xs text-ink/40 tracking-widest uppercase">
            - Product engineering principle
          </footer>
        </motion.blockquote>
      </div>
    </section>
  )
}
