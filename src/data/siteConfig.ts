import type { SiteConfig } from '@/types'

const ONE_DAY_MS = 24 * 60 * 60 * 1000

export const siteConfig: SiteConfig = {
  brandName: 'Manan Patel',
  brandInitials: 'MP',
  navLinks: [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'contact', label: 'Contact', path: '/contact' },
    { id: 'learning', label: 'Learning', path: '/learning' },
  ],
  ctaButton: {
    label: "let's talk",
    path: '/contact',
  },
  themeToggleLabels: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  cache: {
    ttlMs: ONE_DAY_MS,
    githubStorageKey: 'portfolio_github_contributions_cache_v1',
    leetcodeStorageKey: 'portfolio_leetcode_stats_cache_v1',
  },
  pages: {
    '/': {
      title: 'Manan Patel — Portfolio',
      description:
        'AI/ML & Software Engineer portfolio showcasing AI/ML projects, GitHub activity, DSA & System Design progress, learning notes, and certificates.',
    },
    '/projects': {
      title: 'Projects — Manan Patel',
      description: 'Selected full-stack, frontend, backend, and AI/ML projects.',
    },
    '/learning': {
      title: 'Learning & Writing — Manan Patel',
      description: 'Engineering notes, deep dives, and articles written while learning.',
    },
    '/contact': {
      title: 'Contact — Manan Patel',
      description: 'Get in touch with Manan Patel for collaborations, roles, or projects.',
    },
  },
}
