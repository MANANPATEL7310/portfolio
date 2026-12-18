import type { ProjectsSectionData } from '@/types'

export const projectsData: ProjectsSectionData = {
  sectionTitle: 'Projects',
  viewAllLabel: 'All projects',
  viewAllPath: '/projects',
  homeLimit: 3,
  pageTitle: 'All Projects',
  pageSubtitle:
    'A curated collection of full-stack applications, developer tools, and AI experiments.',
  filterCategories: [
    { id: 'all', label: 'All' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'aiml', label: 'AI/ML' },
  ],
  items: [
    {
      id: 'proj-central-portfolio',
      slug: 'centralized-developer-portfolio',
      title: 'Centralized Developer Portfolio',
      summary: 'A token-driven, light/dark portfolio powered by a centralized data store.',
      description:
        'Built with React, TypeScript, Tailwind CSS v4 design tokens, Mode A daily API caching, and dedicated pages for projects, learnings, and contact.',
      tags: ['React', 'TypeScript', 'Tailwind'],
      category: 'frontend',
      featured: true,
      year: '2026',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/mananpatel/portfolio',
      liveUrl: 'https://example.com',
    },
    {
      id: 'proj-api-monitor',
      slug: 'realtime-api-health-monitor',
      title: 'API Health & Latency Tracker',
      summary: 'Monitors endpoint uptime, latency percentiles, and automated incident alerts.',
      description:
        'Full-stack service dashboard featuring scheduled health probes, PostgreSQL time-series logs, and clean light/dark analytics cards.',
      tags: ['Next.js', 'Node.js', 'PostgreSQL'],
      category: 'fullstack',
      featured: true,
      year: '2026',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/mananpatel/api-monitor',
      liveUrl: 'https://example.com',
    },
    {
      id: 'proj-rag-assistant',
      slug: 'semantic-docs-assistant',
      title: 'Semantic Docs Assistant',
      summary: 'AI-powered documentation search using vector embeddings and grounded answers.',
      description:
        'Indexes Markdown and PDF technical documentation into vector chunks to provide source-cited answers with low hallucination.',
      tags: ['Python', 'FastAPI', 'AI/ML'],
      category: 'aiml',
      featured: true,
      year: '2025',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/mananpatel/docs-assistant',
    },
    {
      id: 'proj-task-queue',
      slug: 'distributed-job-runner',
      title: 'Distributed Task Queue',
      summary: 'Lightweight Redis-backed worker queue with retry backoff and dead-letter logs.',
      description:
        'Designed for resilient background processing with exponential retries, idempotency keys, and structured telemetry.',
      tags: ['Node.js', 'Redis', 'Docker'],
      category: 'backend',
      featured: false,
      year: '2025',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/mananpatel/task-queue',
    },
  ],
}
