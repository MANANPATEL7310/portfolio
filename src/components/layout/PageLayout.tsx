import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { usePortfolio } from '@/hooks'
import type { RoutePath } from '@/types'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface LocationScrollState {
  restoreScroll?: boolean
}

export function PageLayout() {
  const { pathname, search, hash, state, key } = useLocation()
  const navigationType = useNavigationType()
  const { store } = usePortfolio()

  const urlKey = `${pathname}${search}`
  const shouldRestoreScroll = Boolean(
    (state as LocationScrollState | null)?.restoreScroll,
  )

  const scrollByHistoryKeyRef = useRef<Map<string, number>>(new Map())
  const scrollByUrlKeyRef = useRef<Map<string, number>>(new Map())
  const activeHistoryKeyRef = useRef(key)
  const activeUrlKeyRef = useRef(urlKey)
  const prevPathnameRef = useRef(pathname)
  const isFirstMountRef = useRef(true)
  const isTransitioningRef = useRef(false)
  const restoreRafRef = useRef<number | null>(null)

  useEffect(() => {
    const previousRestoration =
      'scrollRestoration' in window.history
        ? window.history.scrollRestoration
        : null

    if (previousRestoration !== null) {
      window.history.scrollRestoration = 'manual'
    }

    const handleScroll = () => {
      if (isTransitioningRef.current) return
      const y = window.scrollY
      scrollByHistoryKeyRef.current.set(activeHistoryKeyRef.current, y)
      scrollByUrlKeyRef.current.set(activeUrlKeyRef.current, y)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (previousRestoration !== null) {
        window.history.scrollRestoration = previousRestoration
      }
    }
  }, [])

  useEffect(() => {
    if (pathname.startsWith('/learning/')) return
    const pages = store.siteConfig.pages
    const pageMeta =
      pathname in pages ? pages[pathname as RoutePath] : pages['/']
    document.title = pageMeta.title
  }, [pathname, store.siteConfig.pages])

  useLayoutEffect(() => {
    if (restoreRafRef.current !== null) {
      cancelAnimationFrame(restoreRafRef.current)
      restoreRafRef.current = null
    }

    const pathnameChanged = prevPathnameRef.current !== pathname
    prevPathnameRef.current = pathname
    activeHistoryKeyRef.current = key
    activeUrlKeyRef.current = urlKey

    if (isFirstMountRef.current) {
      isFirstMountRef.current = false
      const initialY = window.scrollY
      scrollByHistoryKeyRef.current.set(key, initialY)
      scrollByUrlKeyRef.current.set(urlKey, initialY)
      return
    }

    // Keep current scroll position for in-page query param updates (filter/search/pagination)
    if (navigationType === 'REPLACE' && !pathnameChanged) {
      const currentY = window.scrollY
      scrollByHistoryKeyRef.current.set(key, currentY)
      scrollByUrlKeyRef.current.set(urlKey, currentY)
      return
    }

    isTransitioningRef.current = true

    const restoreScroll = (targetY: number) => {
      if (targetY <= 0) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        isTransitioningRef.current = false
        return
      }

      const maxScrollable = () =>
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

      window.scrollTo({ top: targetY, behavior: 'instant' })

      if (maxScrollable() >= targetY) {
        isTransitioningRef.current = false
        return
      }

      let attempts = 0
      const tryScroll = () => {
        attempts += 1
        window.scrollTo({ top: targetY, behavior: 'instant' })
        if (maxScrollable() >= targetY || attempts >= 6) {
          restoreRafRef.current = null
          isTransitioningRef.current = false
          return
        }
        restoreRafRef.current = requestAnimationFrame(tryScroll)
      }

      restoreRafRef.current = requestAnimationFrame(tryScroll)
    }

    if (navigationType === 'POP') {
      const targetY =
        scrollByHistoryKeyRef.current.get(key) ??
        scrollByUrlKeyRef.current.get(urlKey) ??
        0
      restoreScroll(targetY)
    } else if (navigationType === 'PUSH' && shouldRestoreScroll) {
      const targetY = scrollByUrlKeyRef.current.get(urlKey) ?? 0
      restoreScroll(targetY)
    } else if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const targetEl = document.getElementById(id)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'instant' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      isTransitioningRef.current = false
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      isTransitioningRef.current = false
    }

    return () => {
      if (restoreRafRef.current !== null) {
        cancelAnimationFrame(restoreRafRef.current)
        restoreRafRef.current = null
      }
      isTransitioningRef.current = false
    }
  }, [key, urlKey, pathname, hash, navigationType, shouldRestoreScroll])

  return (
    <div className="portfolio-shell">
      <Navbar />
      <main className="flex-1 py-6 sm:py-8">
        <div className="portfolio-container portfolio-stack">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
