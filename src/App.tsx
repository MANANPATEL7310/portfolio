import { PortfolioProvider, ThemeProvider } from '@/context'
import { usePortfolio, useTheme } from '@/hooks'

function StepTwoShell() {
  const { theme, toggleTheme } = useTheme()
  const { store, githubState, dsaState } = usePortfolio()

  return (
    <main className="portfolio-shell py-10">
      <div className="portfolio-container portfolio-stack">
        <section className="portfolio-section">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="portfolio-section-title">
                {store.siteConfig.brandName} — Centralized Store Ready
              </h1>
              <p className="portfolio-muted-text">
                Active theme: {theme} · Projects: {store.projects.items.length} ·
                Articles: {store.learning.items.length}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="portfolio-btn portfolio-btn-secondary"
            >
              {theme === 'dark'
                ? store.siteConfig.themeToggleLabels.switchToLight
                : store.siteConfig.themeToggleLabels.switchToDark}
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="portfolio-card">
              <p className="portfolio-card-title">{store.github.sectionTitle}</p>
              <p className="portfolio-muted-text">
                {githubState.data.totalContributions} {store.github.totalSuffix} (
                {githubState.status})
              </p>
            </div>
            <div className="portfolio-card">
              <p className="portfolio-card-title">{store.dsa.sectionTitle}</p>
              <p className="portfolio-muted-text">
                {dsaState.data.totalSolved} {store.dsa.cards.solvedUnit} (
                {dsaState.status})
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <StepTwoShell />
      </PortfolioProvider>
    </ThemeProvider>
  )
}

export default App
