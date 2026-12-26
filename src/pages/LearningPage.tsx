import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Badge, Card, SectionHeader, Tabs } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { LearningCategoryId } from '@/types'

export function LearningPage() {
  const { store } = usePortfolio()
  const { pathname } = useLocation()
  const [selectedCategory, setSelectedCategory] = useState<LearningCategoryId>('all')

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'all') return store.learning.items
    return store.learning.items.filter(
      (item) => item.category === selectedCategory,
    )
  }, [selectedCategory, store.learning.items])

  return (
    <section className="portfolio-section" aria-labelledby="all-learning-heading">
      <SectionHeader
        title={store.learning.pageTitle}
        subtitle={store.learning.pageSubtitle}
        headingId="all-learning-heading"
      />

      <Tabs
        items={store.learning.categories}
        activeId={selectedCategory}
        onChange={setSelectedCategory}
        ariaLabel="Filter learning notes by section"
        idPrefix="learning-filter"
        className="mb-5"
      />

      <div
        role="tabpanel"
        aria-labelledby={`learning-filter-tab-${selectedCategory}`}
        className="flex flex-col gap-3"
      >
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <Card key={article.id} interactive as="article" className="p-0">
              <Link
                to={`/learning/${article.slug}`}
                state={{ from: pathname }}
                className="w-full p-4 flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="portfolio-card-title inline-flex items-center gap-2">
                    <BookOpen className="size-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>{article.title}</span>
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge variant="accent">{article.category}</Badge>
                    <span className="portfolio-muted-text">{article.date}</span>
                  </div>
                </div>

                <p className="portfolio-body-text text-xs sm:text-sm">
                  {article.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <span className="portfolio-muted-text inline-flex items-center gap-1">
                    <span>{article.readTime}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Card>
          ))
        ) : (
          <Card className="text-center py-10">
            <p className="portfolio-muted-text">
              {store.learning.emptyCategoryMessage}
            </p>
          </Card>
        )}
      </div>
    </section>
  )
}
