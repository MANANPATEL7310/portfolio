import { Badge, Card, SectionHeader } from '@/components/common'
import { usePortfolio } from '@/hooks'

export function LearningPage() {
  const { store } = usePortfolio()

  return (
    <section className="portfolio-section">
      <SectionHeader
        title={store.learning.pageTitle}
        subtitle={store.learning.pageSubtitle}
      />

      <div className="flex flex-col gap-3">
        {store.learning.items.map((article) => (
          <Card key={article.id} interactive as="article" className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="portfolio-card-title">{article.title}</h3>
              <div className="flex items-center gap-2">
                <Badge variant="accent">{article.category}</Badge>
                <span className="portfolio-muted-text">{article.date}</span>
              </div>
            </div>
            <p className="portfolio-body-text">{article.summary}</p>
            <p className="portfolio-muted-text">{article.readTime}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
