import type {
  ContributionLevel,
  GithubContributionDay,
  GithubContributionsPayload,
} from '@/types'

interface RawGithubContribution {
  date?: unknown
  count?: unknown
  level?: unknown
}

interface RawGithubApiResponse {
  total?: Record<string, unknown>
  contributions?: RawGithubContribution[]
}

function toContributionLevel(value: unknown): ContributionLevel {
  if (value === 1 || value === 2 || value === 3 || value === 4) {
    return value
  }
  return 0
}

export async function fetchGithubContributions(
  username: string,
  apiEndpointBase: string,
  signal?: AbortSignal,
): Promise<GithubContributionsPayload> {
  const cleanUser = username.trim()
  if (!cleanUser) {
    throw new Error('GitHub username is not configured.')
  }

  const base = apiEndpointBase.replace(/\/+$/, '')
  const url = `${base}/${encodeURIComponent(cleanUser)}?y=last`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`GitHub contributions request failed (${response.status})`)
  }

  const payload = (await response.json()) as RawGithubApiResponse
  if (!Array.isArray(payload.contributions) || payload.contributions.length === 0) {
    throw new Error('GitHub contributions response did not contain calendar data.')
  }

  const contributions: GithubContributionDay[] = payload.contributions
    .filter(
      (entry): entry is RawGithubContribution & { date: string } =>
        typeof entry.date === 'string',
    )
    .map((entry) => ({
      date: entry.date,
      count: typeof entry.count === 'number' && entry.count >= 0 ? entry.count : 0,
      level: toContributionLevel(entry.level),
    }))

  const lastYearTotal = payload.total?.lastYear
  const totalContributions =
    typeof lastYearTotal === 'number'
      ? lastYearTotal
      : contributions.reduce((sum, day) => sum + day.count, 0)

  return {
    username: cleanUser,
    totalContributions,
    contributions,
    isFallback: false,
  }
}
