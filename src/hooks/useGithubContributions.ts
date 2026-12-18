import { useCallback, useEffect } from 'react'
import { fetchGithubContributions } from '@/services'
import { usePortfolio } from './usePortfolio'

const REQUEST_TIMEOUT_MS = 8000

export function useGithubContributions() {
  const { store, githubState, updateGithubData, setGithubStatus } = usePortfolio()
  const { username, apiEndpointBase } = store.github

  const sync = useCallback(
    async (signal?: AbortSignal) => {
      if (!username) return

      const controller = new AbortController()
      let timedOut = false
      const timeoutId = window.setTimeout(() => {
        timedOut = true
        controller.abort()
      }, REQUEST_TIMEOUT_MS)

      const onOuterAbort = () => controller.abort()
      signal?.addEventListener('abort', onOuterAbort)

      setGithubStatus('revalidating')

      try {
        const fresh = await fetchGithubContributions(
          username,
          apiEndpointBase,
          controller.signal,
        )
        if (!signal?.aborted) {
          updateGithubData(fresh)
        }
      } catch {
        if (signal?.aborted && !timedOut) return
        setGithubStatus(githubState.data.isFallback ? 'fallback' : 'error')
      } finally {
        window.clearTimeout(timeoutId)
        signal?.removeEventListener('abort', onOuterAbort)
      }
    },
    [
      username,
      apiEndpointBase,
      githubState.data.isFallback,
      setGithubStatus,
      updateGithubData,
    ],
  )

  useEffect(() => {
    if (!username || githubState.isCacheFresh) return

    const controller = new AbortController()
    void sync(controller.signal)

    return () => controller.abort()
  }, [username, githubState.isCacheFresh, sync])

  const refresh = useCallback(() => {
    void sync()
  }, [sync])

  return {
    config: store.github,
    data: githubState.data,
    status: githubState.status,
    lastSyncedAt: githubState.lastSyncedAt,
    isConfigured: Boolean(username),
    refresh,
  }
}
