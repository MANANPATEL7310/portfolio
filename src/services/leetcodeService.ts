import type { DsaStatsPayload } from '@/types'

interface RawLeetCodeApiResponse {
  status?: unknown
  message?: unknown
  totalSolved?: unknown
  easySolved?: unknown
  mediumSolved?: unknown
  hardSolved?: unknown
  submissionCalendar?: Record<string, unknown>
}

function computeStreakAndActiveDays(
  calendar: Record<string, unknown> | undefined,
  fallbackStreak: number,
  fallbackActiveDays: number,
): { streak: number; activeDays: number } {
  if (!calendar || typeof calendar !== 'object') {
    return { streak: fallbackStreak, activeDays: fallbackActiveDays }
  }

  const activeDayKeys = new Set<string>()
  for (const [tsKey, rawCount] of Object.entries(calendar)) {
    const count = typeof rawCount === 'number' ? rawCount : Number(rawCount)
    const sec = Number(tsKey)
    if (Number.isFinite(sec) && Number.isFinite(count) && count > 0) {
      activeDayKeys.add(new Date(sec * 1000).toISOString().slice(0, 10))
    }
  }

  if (activeDayKeys.size === 0) {
    return { streak: 0, activeDays: 0 }
  }

  // Count consecutive UTC days ending today (or yesterday if today has no submission yet)
  const cursor = new Date()
  cursor.setUTCHours(0, 0, 0, 0)

  const todayKey = cursor.toISOString().slice(0, 10)
  if (!activeDayKeys.has(todayKey)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }

  let streak = 0
  while (activeDayKeys.has(cursor.toISOString().slice(0, 10))) {
    streak += 1
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }

  return { streak, activeDays: activeDayKeys.size }
}

export async function fetchLeetCodeStats(
  username: string,
  apiEndpointBase: string,
  fallback: DsaStatsPayload,
  signal?: AbortSignal,
): Promise<DsaStatsPayload> {
  const cleanUser = username.trim()
  if (!cleanUser) {
    throw new Error('LeetCode username is not configured.')
  }

  const base = apiEndpointBase.replace(/\/+$/, '')
  const url = `${base}/${encodeURIComponent(cleanUser)}`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`LeetCode stats request failed (${response.status})`)
  }

  const raw = (await response.json()) as RawLeetCodeApiResponse
  if (raw.status === 'error' || typeof raw.totalSolved !== 'number') {
    throw new Error(
      typeof raw.message === 'string'
        ? raw.message
        : 'LeetCode stats response was invalid.',
    )
  }

  const { streak, activeDays } = computeStreakAndActiveDays(
    raw.submissionCalendar,
    fallback.streak,
    fallback.activeDays,
  )

  return {
    username: cleanUser,
    totalSolved: raw.totalSolved,
    easySolved: typeof raw.easySolved === 'number' ? raw.easySolved : fallback.easySolved,
    mediumSolved:
      typeof raw.mediumSolved === 'number' ? raw.mediumSolved : fallback.mediumSolved,
    hardSolved: typeof raw.hardSolved === 'number' ? raw.hardSolved : fallback.hardSolved,
    streak,
    activeDays,
    categoriesCount: fallback.categoriesCount,
    categoryLabel: fallback.categoryLabel,
    topCategories: fallback.topCategories,
    isFallback: false,
  }
}
