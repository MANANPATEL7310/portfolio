import { useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '@/components/common'
import { usePortfolio } from '@/hooks'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const { store } = usePortfolio()
  const { brandName, navLinks, ctaButton } = store.siteConfig
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileMenuId = useId()

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="portfolio-navbar">
      <div className="portfolio-container">
        <div className="flex min-h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="text-sm font-semibold tracking-tight text-primary shrink-0"
          >
            {brandName}
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center">
            <ul className="flex items-center gap-1 list-none m-0 p-0">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      isActive
                        ? 'portfolio-nav-link portfolio-nav-link-active'
                        : 'portfolio-nav-link'
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <Button
              to={ctaButton.path}
              variant="primary"
              onClick={closeMenu}
              className="hidden sm:inline-flex"
            >
              {ctaButton.label}
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="portfolio-btn portfolio-btn-secondary px-2.5 py-2 md:hidden"
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            id={mobileMenuId}
            aria-label="Mobile navigation"
            className="border-t border-border py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `w-full justify-start ${
                        isActive
                          ? 'portfolio-nav-link portfolio-nav-link-active'
                          : 'portfolio-nav-link'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <Button
                  to={ctaButton.path}
                  variant="primary"
                  onClick={closeMenu}
                  className="w-full"
                >
                  {ctaButton.label}
                </Button>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  )
}
