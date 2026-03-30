'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useTypewriter } from '@/hooks/useTypewriter'
import { personal } from '@/data/portfolio'
import { ArrowDownRight } from 'lucide-react'

const roles = ['Software Engineer', 'Full Stack Developer', 'Frontend Engineer', 'Product Builder']

// SVG doodle decorations
function DoodleCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <motion.circle
        cx="50" cy="50" r="45"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="8 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 1.2, ease: 'easeInOut' }}
      />
    </svg>
  )
}

function DoodleArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={className} aria-hidden="true">
      <motion.path
        d="M 5 20 Q 40 5 70 20 L 60 12 M 70 20 L 60 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
      />
    </svg>
  )
}

function DoodleStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 50" className={className} aria-hidden="true">
      <motion.path
        d="M25 5 L28 20 L43 18 L32 28 L37 43 L25 35 L13 43 L18 28 L7 18 L22 20 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0, rotate: -30 }}
        animate={{ pathLength: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 2.0 }}
      />
    </svg>
  )
}

// Stacked paper layer
function PaperLayer({
  rotate,
  bg,
  delay,
  zIndex,
  className,
}: {
  rotate: number
  bg: string
  delay: number
  zIndex: number
  className?: string
}) {
  return (
    <motion.div
      className={`absolute inset-0 border-2 border-ink/20 ${className}`}
      style={{ backgroundColor: bg, zIndex, rotate }}
      initial={{ rotate: rotate * 3, opacity: 0, scale: 0.95 }}
      animate={{ rotate, opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const typeText = useTypewriter(roles, 75, 45, 2500)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -140])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-cream pt-16"
      id="home"
    >
      {/* Ruled lines background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, #D4C9B0 39px, #D4C9B0 40px)',
          backgroundPositionY: '80px',
        }}
        aria-hidden="true"
      />

      {/* Left margin line */}
      <div className="absolute left-[80px] top-0 bottom-0 w-px bg-rust/30 hidden lg:block" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center min-h-screen py-24">

          {/* Left column */}
          <motion.div
            className="lg:col-span-7 relative z-10"
            style={shouldReduceMotion ? {} : { y: y1, opacity }}
          >
            {/* Index tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <span className="font-mono text-xs text-rust tracking-widest uppercase border border-rust/40 px-3 py-1">
                Portfolio 2026
              </span>
              <span className="w-8 h-px bg-ink/30" />
              <span className="font-mono text-xs text-ink/40 tracking-widest">{personal.location}</span>
            </motion.div>

            {/* Main heading — massive editorial serif */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                className="font-serif font-black text-[clamp(4rem,10vw,9rem)] leading-[0.9] text-ink tracking-tight"
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {personal.name.split(' ')[0]}
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-6">
              <motion.h1
                className="font-serif font-black italic text-[clamp(4rem,10vw,9rem)] leading-[0.9] text-rust tracking-tight"
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {personal.name.split(' ')[1]}.
              </motion.h1>
            </div>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="font-mono text-xs text-ink/40 tracking-widest">→</span>
              <span className={`font-mono text-base text-ink/70 type-cursor min-h-[1.5em]`}>
                {typeText}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.15 }}
              className="font-sans text-lg text-ink/60 max-w-md leading-relaxed mb-12"
            >
              {personal.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ x: 4, boxShadow: '6px 6px 0 #1A1208' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-ink text-cream font-mono text-sm tracking-widest uppercase px-7 py-4 shadow-ink-md hover:bg-rust transition-colors duration-300"
              >
                See my work
                <ArrowDownRight size={16} />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-2 border-2 border-ink text-ink font-mono text-sm tracking-widest uppercase px-7 py-4 hover:bg-ink hover:text-cream transition-all duration-300"
              >
                Let&apos;s talk
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column — stacked paper card + doodles */}
          <motion.div
            className="lg:col-span-5 relative flex items-center justify-center h-[420px] lg:h-[520px]"
            style={shouldReduceMotion ? {} : { y: y2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {/* Paper stack layers */}
            <div className="relative w-full max-w-[340px] h-[380px] mx-auto">
              <PaperLayer rotate={-6} bg="#C9922A22" delay={0.8} zIndex={1} />
              <PaperLayer rotate={3} bg="#C4522A15" delay={0.9} zIndex={2} />
              <PaperLayer rotate={-1.5} bg="#EDE5D4" delay={1.0} zIndex={3} />

              {/* Front card */}
              <motion.div
                className="absolute inset-0 bg-cream-dark border-2 border-ink z-10 p-8 flex flex-col justify-between"
                initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0.5 }}
                transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Card header */}
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="font-mono text-xs text-ink/40 tracking-widest uppercase">
                      Product x Engineering
                    </div>
                    <DoodleStar className="w-8 h-8 text-rust" />
                  </div>

                  {/* Availability stamp */}
                  <motion.div
                    initial={{ opacity: 0, scale: 1.4, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: -3 }}
                    transition={{ duration: 0.4, delay: 1.6, type: 'spring', stiffness: 300 }}
                    className="inline-block border-2 border-sage text-sage font-mono text-xs px-3 py-1 tracking-widest uppercase"
                    style={{ transform: 'rotate(-3deg)' }}
                  >
                    Available - {personal.availability}
                  </motion.div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {personal.stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 + i * 0.08 }}
                      className="border border-ink/10 p-3 bg-cream"
                    >
                      <div className="font-serif font-black text-2xl text-ink leading-none mb-1">
                        {s.value}
                      </div>
                      <div className="font-mono text-[10px] text-ink/40 tracking-widest uppercase leading-tight">
                        {s.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Floating doodles */}
            <DoodleCircle className="absolute -top-6 -right-4 w-20 h-20 text-rust/50 animate-float-slow" />
            <DoodleArrow className="absolute -bottom-2 -left-8 w-20 h-10 text-ochre/60" />
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-10 hidden lg:flex items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-px h-10 bg-ink/30 mx-auto"
        />
        <span className="font-mono text-xs text-ink/30 tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
