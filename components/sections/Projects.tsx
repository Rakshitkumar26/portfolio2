'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { projects, ProjectItem, socials } from '@/data/portfolio'
import { useTiltCard } from '@/hooks/useTiltCard'
import { slideUp, staggerWrap, staggerChild } from '@/lib/animations'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

function ProjectCard({ project, i }: { project: ProjectItem; i: number }) {
  const { ref, rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTiltCard(8)
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { once: true, margin: '-60px' })

  const isEven = i % 2 === 0

  return (
    <motion.div
      ref={cardRef}
      variants={staggerChild}
      className={`grid lg:grid-cols-12 gap-0 items-stretch border-b-2 border-ink ${
        i === 0 ? 'border-t-2' : ''
      }`}
    >
      {/* Index + title column */}
      <motion.div
        className={`lg:col-span-1 flex items-center justify-center border-r-2 border-ink py-8 px-4 bg-cream-dark ${
          isEven ? '' : 'lg:order-last lg:border-r-0 lg:border-l-2'
        }`}
      >
        <span
          className="font-serif font-black text-4xl text-ink/10 writing-mode-vertical"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {project.index}
        </span>
      </motion.div>

      {/* 3D tilt card */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
        className={`lg:col-span-7 p-8 lg:p-12 bg-cream group ${
          isEven ? '' : 'lg:order-first'
        }`}
      >
        <div className="flex items-start justify-between mb-6">
          <span className="font-mono text-xs text-ink/40 tracking-widest">{project.year}</span>
          <div className="flex items-center gap-3">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: -5 }}
              className="text-ink/40 hover:text-ink transition-colors"
              aria-label={`GitHub for ${project.title}`}
            >
              <Github size={16} />
            </motion.a>
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="text-ink/40 hover:text-rust transition-colors"
              aria-label={`Live link for ${project.title}`}
            >
              <ExternalLink size={16} />
            </motion.a>
          </div>
        </div>

        <h3 className="font-serif font-black text-4xl sm:text-5xl text-ink mb-4 group-hover:text-rust transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        <p className="font-sans text-sm text-ink/60 leading-relaxed mb-8 max-w-lg">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs border border-ink/20 text-ink/50 px-3 py-1 hover:border-rust/50 hover:text-rust transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Visual panel */}
      <motion.div
        className={`group lg:col-span-4 relative overflow-hidden border-l-2 border-ink bg-ink min-h-[200px] lg:min-h-0 flex items-center justify-center ${
          isEven ? '' : 'lg:order-2 lg:border-l-0 lg:border-r-2'
        }`}
        whileHover={{ backgroundColor: '#C4522A' }}
        transition={{ duration: 0.4 }}
      >
        {/* Project image */}
        <div className="relative w-full h-full flex items-center justify-center p-8 min-h-[180px]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            unoptimized
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" aria-hidden="true" />

          {/* Link CTA */}
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-14 h-14 bg-cream text-ink flex items-center justify-center hover:bg-ochre transition-colors opacity-0 group-hover:opacity-100"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight size={22} />
          </motion.a>

          <div className="absolute left-4 right-4 bottom-4 z-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream/60 mb-2">
              Web reference
            </p>
            <p className="font-serif text-lg text-cream leading-tight">{project.title}</p>
          </div>
        </div>

        {/* Project featured tag */}
        {project.featured && (
          <div className="absolute top-4 left-4">
            <span className="font-mono text-[10px] text-cream/60 tracking-widest uppercase border border-cream/20 px-2 py-1">
              Featured
            </span>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-32 px-6 lg:px-10 bg-cream-dark relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={slideUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs text-rust tracking-widest uppercase">§ 03</span>
          <div className="flex-1 h-px bg-ink/10" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-serif font-black text-5xl sm:text-6xl text-ink"
          >
            Selected<br />
            <em className="italic text-rust">Work.</em>
          </motion.h2>
          <motion.a
            variants={slideUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            href={socials.find((item) => item.platform === 'GitHub')?.url ?? 'https://github.com/Rakshitkumar26'}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 4 }}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase border-2 border-ink/30 text-ink/50 px-5 py-3 hover:border-ink hover:text-ink transition-all self-start"
          >
            <Github size={14} />
            All projects
          </motion.a>
        </div>

        {/* Project list */}
        <motion.div variants={staggerWrap} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
