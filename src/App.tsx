import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Card } from '@/components/common'
import { PageLayout } from '@/components/layout'
import { PortfolioProvider, ThemeProvider } from '@/context'
import { ContactPage, HomePage, LearningPage, NotFoundPage, ProjectsPage } from '@/pages'

const LearningArticlePage = lazy(() =>
  import('@/pages/LearningArticlePage').then((m) => ({
    default: m.LearningArticlePage,
  })),
)

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route
              path="/learning/:slug"
              element={
                <Suspense
                  fallback={
                    <section className="portfolio-section">
                      <Card className="py-10 text-center">
                        <p className="portfolio-muted-text">Loading article...</p>
                      </Card>
                    </section>
                  }
                >
                  <LearningArticlePage />
                </Suspense>
              }
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </PortfolioProvider>
    </ThemeProvider>
  )
}

export default App
