import type {
  ContributionLevel,
  GithubContributionDay,
  GithubSectionData,
} from '@/types'

const githubUsername = (import.meta.env.VITE_GITHUB_USERNAME ?? '').trim()

function buildFallbackContributions(weeks = 52): GithubContributionDay[] {
  const totalDays = weeks * 7
  const today = new Date()
  const days: GithubContributionDay[] = []

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const date = new Date(today)
    date.setDate(today.getDate() - offset)

    const seed = (offset * 17 + date.getDay() * 31) % 19
    let level: ContributionLevel = 0
    if (seed >= 16) level = 4
    else if (seed >= 12) level = 3
    else if (seed >= 8) level = 2
    else if (seed >= 4) level = 1

    const count = level === 0 ? 0 : level * 2 + (seed % 3)

    days.push({
      date: date.toISOString().slice(0, 10),
      count,
      level,
    })
  }

  return days
}

const fallbackDays = buildFallbackContributions(52)
const fallbackTotal = fallbackDays.reduce((sum, day) => sum + day.count, 0)

export const githubData: GithubSectionData = {
  sectionTitle: 'Contribution from the github',
  username: githubUsername,
  apiEndpointBase: 'https://github-contributions-api.jogruber.de/v4',
  emptyMessage: 'Add VITE_GITHUB_USERNAME in .env to load live GitHub contributions.',
  totalSuffix: 'contributions in the last year',
  legendLessLabel: 'Less',
  legendMoreLabel: 'More',
  fallback: {
    username: githubUsername || 'mananpatel',
    totalContributions: fallbackTotal,
    contributions: fallbackDays,
    isFallback: true,
  },
}
