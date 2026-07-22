export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tags: string[]
  githubUrl: string
  liveUrl: string
  featured: boolean
  impact: string
}

export interface Experience {
  id: string
  role: string
  company: string
  location: string
  period: string
  description: string[]
  technologies: string[]
}

export interface SkillCategory {
  title: string
  skills: { name: string; level?: string; icon?: string }[]
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Alex Rivera',
    title: 'Senior UI/UX Architect & Frontend Engineer',
    experienceYears: '4+',
    location: 'San Francisco, CA (Remote)',
    bio: 'Specializing in building high-performance SaaS applications, design systems, and modern web platforms with React, Angular, and TypeScript. Passionate about web performance, accessibility, and intuitive micro-interactions.',
    email: 'alex.rivera.dev@example.com',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
    resumeUrl: '/static/resume.pdf',
  },
  skills: [
    {
      title: 'Frontend Architecture',
      skills: [
        { name: 'React / Next.js' },
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'JavaScript (ES6+)' },
        { name: 'Tailwind CSS' },
        { name: 'HTML5 / CSS3' },
      ],
    },
    {
      title: 'State & Data',
      skills: [
        { name: 'Redux / Redux Toolkit' },
        { name: 'RxJS' },
        { name: 'Zustand' },
        { name: 'React Query' },
        { name: 'Firebase' },
        { name: 'REST / GraphQL' },
      ],
    },
    {
      title: 'Engineering & Tooling',
      skills: [
        { name: 'Git / GitHub' },
        { name: 'Vite / Webpack' },
        { name: 'Jest / Playwright' },
        { name: 'CI/CD Pipelines' },
        { name: 'Figma to Code' },
        { name: 'WCAG Accessibility' },
      ],
    },
  ] as SkillCategory[],
  experiences: [
    {
      id: 'exp-1',
      role: 'Senior Frontend Engineer',
      company: 'Apex SaaS Technologies',
      location: 'Remote',
      period: '2023 — Present',
      description: [
        'Architected a multi-tenant React/Next.js design system utilized by 14 product teams, improving UI development speed by 40%.',
        'Led migration of enterprise Angular dashboard modules to Next.js 15, reducing initial load bundle size by 35%.',
        'Mentored junior engineers and enforced strict accessibility standards (WCAG 2.1 AA) across all customer-facing surfaces.',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Framer Motion'],
    },
    {
      id: 'exp-2',
      role: 'Frontend Developer',
      company: 'Nexus Software Solutions',
      location: 'Hybrid',
      period: '2021 — 2023',
      description: [
        'Developed complex data-visualization tools using Angular, RxJS, and D3.js handling 100k+ dynamic telemetry data points.',
        'Implemented state management architectures with Redux Toolkit and Angular Services.',
        'Integrated Firebase Authentication and real-time database syncing for cloud management portals.',
      ],
      technologies: ['Angular', 'TypeScript', 'RxJS', 'Redux', 'Firebase', 'Sass'],
    },
  ] as Experience[],
  projects: [
    {
      id: 'proj-1',
      title: 'CloudMetrics SaaS Engine',
      description: 'Real-time telemetry and cloud analytics dashboard built for enterprise monitoring teams.',
      longDescription: 'A high-throughput analytics platform processing stream metrics. Includes interactive chart builders, dark/light theme switching, and custom alert rule configuration tools.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Zustand'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      featured: true,
      impact: 'Reduced dashboard rendering latency from 2.4s to 450ms.',
    },
    {
      id: 'proj-2',
      title: 'Design System Designkit',
      description: 'Accessible, unstyled component primitives with full keyboard navigation and micro-interactions.',
      longDescription: 'A production-grade design system toolkit featuring 30+ accessible components built with accessibility-first standards and CSS variable-driven dynamic themes.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Storybook'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      featured: true,
      impact: 'Adopted by 5,000+ developers on GitHub.',
    },
    {
      id: 'proj-3',
      title: 'Angular Commerce Portal',
      description: 'High-performance e-commerce platform engine with real-time inventory management.',
      longDescription: 'Built with Angular and RxJS featuring modular lazy loading, custom dynamic form generation engines, and optimistic UI updates.',
      tags: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Tailwind CSS'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      featured: false,
      impact: 'Achieved 99/100 Mobile Lighthouse Performance score.',
    },
  ] as Project[],
}