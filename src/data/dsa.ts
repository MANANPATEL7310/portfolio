import type { DsaSectionData } from '@/types'

const leetcodeUsername = (import.meta.env.VITE_LEETCODE_USERNAME ?? '').trim()

export const dsaData: DsaSectionData = {
  sectionTitle: 'DSA Section',
  languageTag: '(DSA in Java)',
  username: leetcodeUsername,
  profileUrl: leetcodeUsername
    ? `https://leetcode.com/u/${leetcodeUsername}/`
    : 'https://leetcode.com/',
  apiEndpointBase: 'https://leetcode-api-faisalshohag.vercel.app',
  cards: {
    solvedTitle: 'LeetCode',
    solvedUnit: 'Solved',
    streakTitle: 'Streak',
    streakUnit: 'Day Streak',
    categoriesTitle: 'Categories',
  },
  fallback: {
    username: leetcodeUsername || 'mananpatel',
    totalSolved: 185,
    easySolved: 78,
    mediumSolved: 89,
    hardSolved: 18,
    streak: 14,
    activeDays: 92,
    categoriesCount: 23,
    categoryLabel: 'Problem Solving Topics',
    topCategories: [
      { label: 'Arrays & Hashing', count: 42 },
      { label: 'Dynamic Programming', count: 28 },
      { label: 'Trees & Graphs', count: 35 },
    ],
    isFallback: true,
  },
}
