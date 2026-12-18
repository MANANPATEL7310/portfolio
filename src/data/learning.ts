import type { LearningSectionData } from '@/types'

export const learningData: LearningSectionData = {
  sectionTitle: 'Learning',
  viewAllLabel: 'All writings',
  viewAllPath: '/learning',
  homeLimit: 3,
  pageTitle: 'Learning & Writing',
  pageSubtitle:
    'Notes on frontend architecture, system design, TypeScript patterns, and problem solving.',
  items: [
    {
      id: 'learn-swr-caching',
      slug: 'stale-while-revalidate-client-caching',
      title: 'Stale-While-Revalidate Caching for Client APIs',
      date: 'Dec 12, 2026',
      readTime: '4 min read',
      category: 'Frontend Architecture',
      tags: ['React', 'Caching', 'UX'],
      summary:
        'How pairing localStorage snapshots with background revalidation eliminates loading flicker on slow public APIs.',
      content: [
        'Public community APIs can experience cold-starts or intermittent latency. Blocking the UI behind a spinner degrades perceived performance.',
        'By storing the latest response in localStorage with a fetchedAt timestamp and falling back to typed local baseline data, the UI renders instantaneously.',
        'When the 24-hour TTL expires, a silent background fetch refreshes state and storage without jarring layout shifts.',
      ],
      featured: true,
    },
    {
      id: 'learn-design-tokens',
      slug: 'zero-hardcoded-css-with-tailwind-v4',
      title: 'Zero Hardcoded CSS Using Tailwind v4 @theme Inline',
      date: 'Nov 28, 2026',
      readTime: '5 min read',
      category: 'CSS Systems',
      tags: ['Tailwind v4', 'CSS Variables', 'Theming'],
      summary:
        'Mapping semantic light/dark CSS custom properties into Tailwind utilities for single-source theming.',
      content: [
        'Hardcoding hex colors inside components makes theme updates brittle and duplicates styling decisions across dozens of files.',
        'Separating palette tokens into tokens.css and exposing them through Tailwind v4 @theme inline allows runtime [data-theme] switching with zero build-time duplication.',
      ],
      featured: true,
    },
    {
      id: 'learn-dp-patterns',
      slug: 'recognizing-dynamic-programming-states',
      title: 'Recognizing State Transitions in Dynamic Programming',
      date: 'Nov 04, 2026',
      readTime: '6 min read',
      category: 'DSA',
      tags: ['Algorithms', 'LeetCode', 'DP'],
      summary:
        'A practical checklist for turning recursive brute-force solutions into clean bottom-up DP tables.',
      content: [
        'Most dynamic programming problems become straightforward once you identify what information is strictly needed at index i.',
        'Start by writing the recurrence cleanly with memoization, verify base cases, and only then optimize space complexity.',
      ],
      featured: true,
    },
    {
      id: 'learn-ts-strict',
      slug: 'centralized-type-contracts-react',
      title: 'Why Centralized Type Contracts Simplify React Apps',
      date: 'Oct 19, 2026',
      readTime: '3 min read',
      category: 'TypeScript',
      tags: ['TypeScript', 'Architecture'],
      summary:
        'Designing strict domain interfaces before writing components keeps UI and API layers decoupled.',
      content: [
        'When types live alongside centralized data modules, refactoring a field immediately surfaces every impacted component at compile time.',
      ],
      featured: false,
    },
  ],
}
