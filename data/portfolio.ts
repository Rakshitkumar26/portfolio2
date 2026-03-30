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
  image: string
  imageAlt: string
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
  name: 'Rakshit Kumar',
  initials: 'RK',
  tagline: 'Associate Software Engineer building full-stack products with React, Next.js, Node.js, Java, and performance-focused backend systems.',
  bio: [
    'Associate Software Engineer with hands-on experience delivering full-stack web applications across customer-facing and internal platforms. My work combines modern frontend development in React and Next.js with backend services in Node.js and Java, with a strong focus on API design, application reliability, and production readiness.',
    'At Omnie Solutions, I have owned features from requirement clarification through deployment, built and maintained REST and GraphQL integrations, improved backend performance through query optimization and refactoring, and contributed to testing, debugging, and mentoring. I enjoy simplifying complex business workflows into products that feel stable, scalable, and easy to use.',
  ],
  location: 'Delhi, India',
  email: 'r.rakshitkumar26@gmail.com',
  availability: 'Open to impactful product teams',
  resumeUrl: '/Rakshit_Kumar_Jan_2026.pdf',
  stats: [
    { label: 'Experience', value: '2+ yrs' },
    { label: 'APIs built', value: '18+' },
    { label: 'Features owned', value: '5+' },
    { label: 'Core stack', value: 'React + Java' },
  ],
}

export const skills: SkillItem[] = [
  { label: 'JavaScript', category: 'Craft', level: 92, note: 'Core language' },
  { label: 'TypeScript', category: 'Craft', level: 90, note: 'Typed frontend and APIs' },
  { label: 'Java', category: 'Craft', level: 84, note: 'Backend services' },
  { label: 'SQL', category: 'Craft', level: 86, note: 'Query design and reporting' },
  { label: 'REST APIs', category: 'Craft', level: 88, note: 'Service integrations' },
  { label: 'React', category: 'Frameworks', level: 92, note: 'Production UIs' },
  { label: 'Next.js', category: 'Frameworks', level: 88, note: 'Modern web apps' },
  { label: 'Node.js', category: 'Frameworks', level: 84, note: 'Backend services' },
  { label: 'Spring Boot', category: 'Frameworks', level: 82, note: 'Java APIs' },
  { label: 'NestJS', category: 'Frameworks', level: 74, note: 'Service layers' },
  { label: 'Redux Toolkit', category: 'Frameworks', level: 86, note: 'App state' },
  { label: 'Responsive UI', category: 'Design', level: 87, note: 'Desktop to mobile' },
  { label: 'Design Systems', category: 'Design', level: 82, note: 'Reusable patterns' },
  { label: 'Accessibility', category: 'Design', level: 80, note: 'Inclusive interfaces' },
  { label: 'Workflow UX', category: 'Design', level: 89, note: 'Complex products' },
  { label: 'Git', category: 'Tooling', level: 92, note: 'Daily collaboration' },
  { label: 'Azure', category: 'Tooling', level: 80, note: 'Cloud deployments' },
  { label: 'Docker', category: 'Tooling', level: 76, note: 'Local consistency' },
  { label: 'Redis', category: 'Tooling', level: 76, note: 'Caching and async flows' },
  { label: 'Postman', category: 'Tooling', level: 84, note: 'API validation' },
  { label: 'Jest', category: 'Tooling', level: 80, note: 'Frontend testing' },
]

export const projects: ProjectItem[] = [
  {
    title: 'Alpha Coach',
    year: '2026',
    description: 'A coaching product experience focused on growth programs, guided journeys, and high-clarity user flows. I contributed to the product UI and helped shape a smoother, more polished web experience for end users.',
    tags: ['Next.js', 'React', 'TypeScript', 'Product UI', 'Responsive Design'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://www.alphacoach.app/evolve',
    featured: true,
    index: '01',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.alphacoach.app%2Fevolve?w=1200',
    imageAlt: 'Alpha Coach product website reference',
  },
  {
    title: 'Ordering System',
    year: '2025',
    description: 'A secure ordering dashboard built around operational visibility, order tracking, and role-based workflows. The work focused on building dependable admin experiences for day-to-day business operations.',
    tags: ['Dashboard UI', 'Operations', 'Secure Access', 'Admin Workflows', 'Azure'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://omkitchen-web-prod.azurewebsites.net/secure/dashboard',
    featured: true,
    index: '02',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.omorganickitchen.com%2F?w=1200',
    imageAlt: 'OM Kitchen website reference used for the ordering system project',
  },
  {
    title: 'BIA Admin Portal',
    year: '2025',
    description: 'An internal admin portal designed for account management, operational control, and streamlined back-office workflows. I helped shape a dashboard experience centered on speed, clarity, and maintainability.',
    tags: ['Admin Portal', 'Role Management', 'Internal Tools', 'Workflow Design', 'Reporting'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://mybia.biagroup.com/account/login.html',
    featured: true,
    index: '03',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fmybia.biagroup.com%2Faccount%2Flogin.html?w=1200',
    imageAlt: 'BIA portal login reference',
  },
  {
    title: 'Health Clix',
    year: '2025',
    description: 'A healthcare-facing digital product built to support patient and care-team workflows with a clean, trustworthy interface. My work emphasized usability, responsive layouts, and strong information hierarchy.',
    tags: ['Healthcare', 'Patient Experience', 'Responsive UI', 'React', 'Frontend'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://healthclix.com/',
    featured: true,
    index: '04',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fhealthclix.com%2F?w=1200',
    imageAlt: 'Health Clix website reference',
  },
  {
    title: 'Optum Specialty Pharmacy',
    year: '2024',
    description: 'A specialty pharmacy experience supporting high-touch medication workflows, better service visibility, and smoother digital support for users navigating complex care journeys.',
    tags: ['Optum', 'Healthcare', 'Pharmacy', 'Enterprise UI', 'Journey Design'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://www.optum.com/en/pharmacy-services/specialty-pharmacy.html',
    featured: false,
    index: '05',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.optum.com%2Fen%2Fpharmacy-services%2Fspecialty-pharmacy.html?w=1200',
    imageAlt: 'Optum specialty pharmacy reference page',
  },
  {
    title: 'Optum Rebate Tool',
    year: '2024',
    description: 'A rebate-focused workflow product built around business logic, pricing visibility, and structured reporting. I contributed to simplifying dense data workflows into interfaces that teams could move through confidently.',
    tags: ['Optum', 'Data Workflows', 'Enterprise Tooling', 'Reporting', 'Business Logic'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://business.optum.com/en/pharmacy-benefit-management.html',
    featured: false,
    index: '06',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fbusiness.optum.com%2Fen%2Fpharmacy-benefit-management.html?w=1200',
    imageAlt: 'Optum pharmacy benefit management reference',
  },
  {
    title: 'LIXIL Admin Tool',
    year: '2024',
    description: 'An internal admin application for structured operations, user oversight, and cross-team workflow support. The product work centered on reliability, clean data presentation, and practical administrative UX.',
    tags: ['LIXIL', 'Admin Tool', 'Enterprise UX', 'Internal Platform', 'Operations'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://www.lixil.com/',
    featured: false,
    index: '07',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.lixil.com%2F?w=1200',
    imageAlt: 'LIXIL company website reference',
  },
  {
    title: 'Bank of America',
    year: '2023',
    description: 'Enterprise banking work focused on secure, high-trust user experiences and workflow consistency. I contributed to product interfaces where stability, clarity, and compliance expectations were especially important.',
    tags: ['Fintech', 'Secure UX', 'Enterprise Delivery', 'Banking', 'Frontend'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://www.bankofamerica.com/',
    featured: false,
    index: '08',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.bankofamerica.com%2F?w=1200',
    imageAlt: 'Bank of America website reference',
  },
  {
    title: 'Optum Specialty Infusion',
    year: '2023',
    description: 'A specialty infusion experience supporting care coordination, medication delivery workflows, and clearer digital touchpoints for complex therapy journeys.',
    tags: ['Optum', 'Infusion Care', 'Healthcare UX', 'Portal Experience', 'Frontend'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://www.optum.com/en/pharmacy-services/infusion-pharmacy.html',
    featured: false,
    index: '09',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.optum.com%2Fen%2Fpharmacy-services%2Finfusion-pharmacy.html?w=1200',
    imageAlt: 'Optum specialty infusion reference page',
  },
  {
    title: 'Optum Specialty Provider',
    year: '2023',
    description: 'A provider-facing specialty workflow portal designed to surface information quickly and reduce friction for care teams, business users, and support operations.',
    tags: ['Optum', 'Provider Portal', 'Healthcare', 'Enterprise Workflows', 'Admin UX'],
    github: 'https://github.com/Rakshitkumar26',
    live: 'https://business.optum.com/en/pharmacy-services/specialty/specialty-providers/provider-portal.html',
    featured: false,
    index: '10',
    image: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fbusiness.optum.com%2Fen%2Fpharmacy-services%2Fspecialty%2Fspecialty-providers%2Fprovider-portal.html?w=1200',
    imageAlt: 'Optum specialty provider portal reference',
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Omnie Solutions',
    role: 'Associate Software Developer',
    period: 'January 2024 - Present',
    type: 'Full-stack development',
    bullets: [
      'Owned end-to-end development of 5+ customer-facing and internal features, from requirement clarification to production deployment.',
      'Designed and maintained 18+ REST APIs and GraphQL endpoints using Node.js and Spring Boot, improving backend response times by 25-30% through query optimization and refactoring.',
      'Refactored Java backend modules to reduce redundant database queries by about 20% and improve reliability across production workflows.',
      'Led root-cause analysis for recurring production issues and long-term fixes, reducing high-priority incidents by around 30% across three release cycles.',
      'Improved automated test coverage by roughly 40% across three projects and helped reduce post-release defects for critical features.',
      'Mentored junior developers and interns on architecture, workflows, and debugging practices, reducing ramp-up time by about 40%.',
    ],
  },
  {
    company: 'Omnie Solutions',
    role: 'Trainee Software Developer',
    period: 'August 2023 - December 2023',
    type: 'Early career role',
    bullets: [
      'Assisted in building React and Node.js modules and delivered 5+ UI improvements across active projects.',
      'Added unit tests that helped reduce post-deployment bugs and strengthened confidence in releases.',
      'Built practical experience with Git workflows, SDLC practices, production debugging, and collaborative code reviews.',
    ],
  },
]

export const socials: SocialItem[] = [
  { platform: 'GitHub', handle: '@Rakshitkumar26', url: 'https://github.com/Rakshitkumar26' },
  { platform: 'Portfolio', handle: 'rakshit.works', url: 'https://rakshit.works/' },
  { platform: 'Email', handle: 'r.rakshitkumar26@gmail.com', url: 'mailto:r.rakshitkumar26@gmail.com' },
]

export const marqueeItems = [
  'Enterprise Dashboards',
  '✦',
  'Healthcare Platforms',
  '✦',
  'Provider Portals',
  '✦',
  'Admin Systems',
  '✦',
  'Product UI',
  '✦',
  'Ordering Workflows',
  '✦',
  'Fintech Interfaces',
  '✦',
  'Responsive Frontend',
  '✦',
]
