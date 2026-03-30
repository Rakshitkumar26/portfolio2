export interface SkillItem {
  label: string
  category: 'Craft' | 'Frameworks' | 'Tooling' | 'Design'
  level: number
  note: string
}

export interface ProjectItem {
  title: string
  year: string
  description: string
  tags: string[]
  github: string
  live: string
  featured: boolean
  index: string
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  type: string
  bullets: string[]
}

export interface SocialItem {
  platform: string
  handle: string
  url: string
}

export const personal = {
  name: 'Jordan Vale',
  initials: 'JV',
  tagline: 'I craft digital things that feel inevitable.',
  bio: [
    "Designer-engineer hybrid obsessed with the craft of making. I believe good software should feel as considered as a well-bound book — every interaction deliberate, every transition earned.",
    "I've spent 7 years at the intersection of systems thinking and visual craft, building products that have reached millions while maintaining the warmth of something handmade.",
  ],
  location: 'Brooklyn, NY',
  email: 'jordan@vale.studio',
  availability: 'Open to select projects',
  stats: [
    { label: 'Years of craft', value: '7' },
    { label: 'Products shipped', value: '34' },
    { label: 'Lines deleted', value: '∞' },
    { label: 'Cold brews consumed', value: '4,821' },
  ],
}

export const skills: SkillItem[] = [
  { label: 'TypeScript', category: 'Craft', level: 96, note: 'Daily driver' },
  { label: 'Python', category: 'Craft', level: 85, note: 'Backend & data' },
  { label: 'Rust', category: 'Craft', level: 65, note: 'Learning' },
  { label: 'SQL', category: 'Craft', level: 88, note: 'Complex queries' },
  { label: 'React', category: 'Frameworks', level: 95, note: '5+ years' },
  { label: 'Next.js', category: 'Frameworks', level: 93, note: 'App Router' },
  { label: 'Svelte', category: 'Frameworks', level: 78, note: 'For fun' },
  { label: 'FastAPI', category: 'Frameworks', level: 84, note: 'Go-to API' },
  { label: 'Figma', category: 'Design', level: 90, note: 'Full workflow' },
  { label: 'Motion', category: 'Design', level: 92, note: 'Physics-based' },
  { label: 'Three.js', category: 'Design', level: 70, note: 'Shaders too' },
  { label: 'Docker', category: 'Tooling', level: 88, note: 'Always' },
  { label: 'AWS', category: 'Tooling', level: 82, note: 'Certified' },
  { label: 'Git', category: 'Tooling', level: 97, note: 'Git blame master' },
]

export const projects: ProjectItem[] = [
  {
    title: 'Folio OS',
    year: '2024',
    description: 'A browser-native operating system metaphor for managing creative work. Draggable windows, a real filesystem, and a novel context-menu-first UX paradigm. Built for the indie creator economy.',
    tags: ['TypeScript', 'React', 'IndexedDB', 'Framer Motion', 'Zustand'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
    index: '01',
  },
  {
    title: 'Vessel',
    year: '2024',
    description: 'An ambient journaling app that uses NLP to surface emotional patterns over time. No streaks, no gamification — just quiet, honest reflection with beautiful weekly digests.',
    tags: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL', 'Resend'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
    index: '02',
  },
  {
    title: 'Chorus API',
    year: '2023',
    description: 'A real-time collaborative data layer. Think Firebase but with relational semantics, fine-grained permissions, and a graph query language that compiles to SQL.',
    tags: ['Rust', 'WebSockets', 'PostgreSQL', 'Redis', 'gRPC'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
    index: '03',
  },
  {
    title: 'Topography',
    year: '2023',
    description: 'A generative art tool that converts geographical data into aesthetic poster art. Users can render any city in 12 visual styles. Sold 6,000+ prints.',
    tags: ['Python', 'OpenStreetMap', 'Cairo', 'Stripe', 'Vercel'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
    index: '04',
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Linear',
    role: 'Staff Engineer',
    period: '2022 — Now',
    type: 'Full-time',
    bullets: [
      'Technical lead for the Cycles and Roadmaps product surface, used by 60k+ engineering teams',
      'Drove a 3× performance improvement in the issue list renderer via virtualization and query batching',
      'Established the frontend platform guild and wrote the state management RFC adopted company-wide',
    ],
  },
  {
    company: 'Figma',
    role: 'Senior Software Engineer',
    period: '2020 — 2022',
    type: 'Full-time',
    bullets: [
      'Owned the Dev Mode feature from prototype to GA, now the primary handoff tool for 4M+ designers',
      'Implemented a proprietary CRDT-based sync engine reducing conflict-resolution edge cases by 70%',
      'Mentored 6 engineers across 2 teams; established bi-weekly design critique sessions for eng',
    ],
  },
  {
    company: 'Freelance Studio',
    role: 'Design Engineer',
    period: '2017 — 2020',
    type: 'Independent',
    bullets: [
      'Delivered 28 client engagements across fintech, editorial, and consumer apps',
      'Built Ember, an internal design token manager used by 3 agency clients with $2M+ in ARR',
      'Spoke at CSSConf 2019 on "The Physics of Delight" — motion design principles for engineers',
    ],
  },
]

export const socials: SocialItem[] = [
  { platform: 'GitHub', handle: '@jordanvale', url: 'https://github.com' },
  { platform: 'Twitter', handle: '@jordanvale', url: 'https://twitter.com' },
  { platform: 'Read.cv', handle: 'jordanvale', url: 'https://read.cv' },
  { platform: 'Are.na', handle: 'jordan-vale', url: 'https://www.are.na' },
]

export const marqueeItems = [
  'Design Systems',
  '✦',
  'Motion Design',
  '✦',
  'API Architecture',
  '✦',
  'Creative Engineering',
  '✦',
  'Open Source',
  '✦',
  'Type Design',
  '✦',
  'Generative Art',
  '✦',
  'Performance',
  '✦',
]
