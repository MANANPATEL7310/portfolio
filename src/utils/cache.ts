import type { CachedPayload } from '@/types'

export function readCachedEntry<T>(
  storageKey: string,
  expectedSourceKey: string,
): CachedPayload<T> | null {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return null

    const parsed = JSON.parse(raw) as Partial<CachedPayload<T>>
    if (
      !parsed ||
      typeof parsed.fetchedAt !== 'number' ||
      parsed.sourceKey !== expectedSourceKey ||
      parsed.data === undefined
    ) {
      return null
    }

    return parsed as CachedPayload<T>
  } catch {
    return null
  }
}

export function writeCachedEntry<T>(
  storageKey: string,
  data: T,
  sourceKey: string,
): CachedPayload<T> {
  const payload: CachedPayload<T> = {
    data,
    fetchedAt: Date.now(),
    sourceKey,
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(payload))
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }

  return payload
}

export function isCacheValid(
  entry: CachedPayload<unknown> | null,
  ttlMs: number,
): boolean {
  if (!entry) return false
  return Date.now() - entry.fetchedAt < ttlMs
}
