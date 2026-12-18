import { useCallback, useEffect } from 'react'
import { fetchLeetCodeStats } from '@/services'
import { usePortfolio } from './usePortfolio'

const REQUEST_TIMEOUT_MS = 10000

export function useLeetCodeStats() {
  const { store, dsaState, updateDsaData, setDsaStatus } = usePortfolio()
  const { username, apiEndpointBase, fallback } = store.dsa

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

      setDsaStatus('revalidating')

      try {
        const fresh = await fetchLeetCodeStats(
          username,
          apiEndpointBase,
          fallback,
          controller.signal,
        )
        if (!signal?.aborted) {
          updateDsaData(fresh)
        }
      } catch {
        if (signal?.aborted && !timedOut) return
        setDsaStatus(dsaState.data.isFallback ? 'fallback' : 'error')
      } finally {
        window.clearTimeout(timeoutId)
        signal?.removeEventListener('abort', onOuterAbort)
      }
    },
    [
      username,
      apiEndpointBase,
      fallback,
      dsaState.data.isFallback,
      setDsaStatus,
      updateDsaData,
    ],
  )

  useEffect(() => {
    if (!username || dsaState.isCacheFresh) return

    const controller = new AbortController()
    void sync(controller.signal)

    return () => controller.abort()
  }, [username, dsaState.isCacheFresh, sync])

  const refresh = useCallback(() => {
    void sync()
  }, [sync])

  return {
    config: store.dsa,
    data: dsaState.data,
    status: dsaState.status,
    lastSyncedAt: dsaState.lastSyncedAt,
    isConfigured: Boolean(username),
    refresh,
  }
}
