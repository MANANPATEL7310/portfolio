import { useMemo } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Badge, Card, SectionHeader } from '@/components/common'
import { usePortfolio } from '@/hooks'

export function LearningSection() {
  const { store } = usePortfolio()
  const { pathname } = useLocation()
  const { sectionTitle, viewAllLabel, viewAllPath, homeLimit, items } = store.learning

  const featuredArticles = useMemo(() => {
    const featured = items.filter((item) => item.featured)
    const source = featured.length > 0 ? featured : items
    return source.slice(0, homeLimit)
  }, [items, homeLimit])

  return (
    <section className="portfolio-section" aria-labelledby="learning-heading">
      <SectionHeader
        title={sectionTitle}
        headingId="learning-heading"
        actionLabel={viewAllLabel}
        actionTo={viewAllPath}
      />

      <div className="flex flex-col gap-3">
        {featuredArticles.map((article) => (
          <Card key={article.id} interactive as="article" className="p-0">
            <Link
              to={`/learning/${article.slug}`}
              state={{ from: pathname }}
              className="w-full p-4 flex flex-col gap-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="portfolio-card-title inline-flex items-center gap-2">
                  <BookOpen className="size-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>{article.title}</span>
                </h3>
                <Badge variant="accent">{article.category}</Badge>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="portfolio-body-text text-xs flex-1">
                  <span className="portfolio-muted-text mr-2">
                    {article.date} · {article.readTime}
                  </span>
                  {article.summary}
                </p>
                <ArrowRight
                  className="size-3.5 text-muted shrink-0"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
