import { Moon, Sun } from 'lucide-react'
import { usePortfolio, useTheme } from '@/hooks'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const { store } = usePortfolio()
  const label = isDark
    ? store.siteConfig.themeToggleLabels.switchToLight
    : store.siteConfig.themeToggleLabels.switchToDark

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="portfolio-btn portfolio-btn-secondary px-2.5 py-2"
    >
      {isDark ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
    </button>
  )
}
