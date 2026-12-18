import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { portfolioStore } from '@/data'
import type {
  ApiSyncStatus,
  DsaStatsPayload,
  GithubContributionsPayload,
} from '@/types'
import { isCacheValid, readCachedEntry, writeCachedEntry } from '@/utils/cache'
import { PortfolioContext, type LiveFeedState } from './portfolioContext'

interface PortfolioProviderProps {
  children: ReactNode
}

function getInitialGithubState(): LiveFeedState<GithubContributionsPayload> {
  const { cache } = portfolioStore.siteConfig
  const { username, fallback } = portfolioStore.github
  if (!username) {
    return {
      data: fallback,
      status: 'fallback',
      lastSyncedAt: null,
      isCacheFresh: true,
    }
  }

  const cached = readCachedEntry<GithubContributionsPayload>(
    cache.githubStorageKey,
    username,
  )

  if (cached) {
    const fresh = isCacheValid(cached, cache.ttlMs)
    return {
      data: cached.data,
      status: fresh ? 'fresh' : 'idle',
      lastSyncedAt: cached.fetchedAt,
      isCacheFresh: fresh,
    }
  }

  return {
    data: fallback,
    status: 'fallback',
    lastSyncedAt: null,
    isCacheFresh: false,
  }
}

function getInitialDsaState(): LiveFeedState<DsaStatsPayload> {
  const { cache } = portfolioStore.siteConfig
  const { username, fallback } = portfolioStore.dsa
  if (!username) {
    return {
      data: fallback,
      status: 'fallback',
      lastSyncedAt: null,
      isCacheFresh: true,
    }
  }

  const cached = readCachedEntry<DsaStatsPayload>(
    cache.leetcodeStorageKey,
    username,
  )

  if (cached) {
    const fresh = isCacheValid(cached, cache.ttlMs)
    return {
      data: cached.data,
      status: fresh ? 'fresh' : 'idle',
      lastSyncedAt: cached.fetchedAt,
      isCacheFresh: fresh,
    }
  }

  return {
    data: fallback,
    status: 'fallback',
    lastSyncedAt: null,
    isCacheFresh: false,
  }
}

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const [githubState, setGithubState] = useState<LiveFeedState<GithubContributionsPayload>>(
    getInitialGithubState,
  )
  const [dsaState, setDsaState] = useState<LiveFeedState<DsaStatsPayload>>(
    getInitialDsaState,
  )

  const updateGithubData = useCallback((payload: GithubContributionsPayload) => {
    const { cache } = portfolioStore.siteConfig
    const sourceKey = portfolioStore.github.username || payload.username
    const saved = writeCachedEntry(cache.githubStorageKey, payload, sourceKey)

    setGithubState({
      data: saved.data,
      status: 'fresh',
      lastSyncedAt: saved.fetchedAt,
      isCacheFresh: true,
    })
  }, [])

  const setGithubStatus = useCallback((status: ApiSyncStatus) => {
    setGithubState((prev) => ({ ...prev, status }))
  }, [])

  const updateDsaData = useCallback((payload: DsaStatsPayload) => {
    const { cache } = portfolioStore.siteConfig
    const sourceKey = portfolioStore.dsa.username || payload.username
    const saved = writeCachedEntry(cache.leetcodeStorageKey, payload, sourceKey)

    setDsaState({
      data: saved.data,
      status: 'fresh',
      lastSyncedAt: saved.fetchedAt,
      isCacheFresh: true,
    })
  }, [])

  const setDsaStatus = useCallback((status: ApiSyncStatus) => {
    setDsaState((prev) => ({ ...prev, status }))
  }, [])

  const value = useMemo(
    () => ({
      store: portfolioStore,
      githubState,
      dsaState,
      updateGithubData,
      setGithubStatus,
      updateDsaData,
      setDsaStatus,
    }),
    [
      githubState,
      dsaState,
      updateGithubData,
      setGithubStatus,
      updateDsaData,
      setDsaStatus,
    ],
  )

  return (
    <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
  )
}
