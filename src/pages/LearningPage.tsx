import { useMemo, useState } from 'react'
import { BookOpen } from 'lucide-react'
import {
  ArticleReaderModal,
  Badge,
  Card,
  SectionHeader,
  Tabs,
  type TabOption,
} from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { LearningArticle } from '@/types'

export function LearningPage() {
  const { store } = usePortfolio()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [activeArticle, setActiveArticle] = useState<LearningArticle | null>(null)

  const categoryTabs: TabOption<string>[] = useMemo(() => {
    const unique = Array.from(
      new Set(store.learning.items.map((item) => item.category)),
    )
    return [
      { id: 'all', label: 'All' },
      ...unique.map((cat) => ({ id: cat, label: cat })),
    ]
  }, [store.learning.items])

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
        items={categoryTabs}
        activeId={selectedCategory}
        onChange={setSelectedCategory}
        ariaLabel="Filter articles by topic"
        idPrefix="learning-filter"
        className="mb-5"
      />

      <div
        role="tabpanel"
        aria-labelledby={`learning-filter-tab-${selectedCategory}`}
        className="flex flex-col gap-3"
      >
        {filteredArticles.map((article) => (
          <Card key={article.id} interactive as="article" className="p-0">
            <button
              type="button"
              onClick={() => setActiveArticle(article)}
              className="w-full text-left p-4 flex flex-col gap-2 cursor-pointer"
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
                <span className="portfolio-muted-text">{article.readTime}</span>
              </div>
            </button>
          </Card>
        ))}
      </div>

      <ArticleReaderModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  )
}
