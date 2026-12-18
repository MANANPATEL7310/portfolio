import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { usePortfolio } from '@/hooks'
import type { RoutePath } from '@/types'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function PageLayout() {
  const { pathname } = useLocation()
  const { store } = usePortfolio()

  useEffect(() => {
    if (pathname.startsWith('/learning/')) return
    const pages = store.siteConfig.pages
    const pageMeta =
      pathname in pages ? pages[pathname as RoutePath] : pages['/']
    document.title = pageMeta.title
  }, [pathname, store.siteConfig.pages])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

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
