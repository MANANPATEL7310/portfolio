import { Route, Routes } from 'react-router-dom'
import { PageLayout } from '@/components/layout'
import { PortfolioProvider, ThemeProvider } from '@/context'
import {
  ContactPage,
  HomePage,
  LearningPage,
  NotFoundPage,
  ProjectsPage,
} from '@/pages'

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </PortfolioProvider>
    </ThemeProvider>
  )
}

export default App
