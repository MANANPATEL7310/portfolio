import { usePortfolio } from '@/hooks'

export function Footer() {
  const { store } = usePortfolio()
  const activeQuote = store.footer.quotes[0]

  if (!activeQuote) return null

  return (
    <footer className="pb-8">
      <div className="portfolio-container">
        <div className="portfolio-section flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="portfolio-body-text">“{activeQuote.text}”</p>
          <p className="portfolio-muted-text shrink-0 sm:text-right">
            ~ {activeQuote.author}
          </p>
        </div>
      </div>
    </footer>
  )
}
