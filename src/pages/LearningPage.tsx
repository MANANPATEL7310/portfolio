import { useId, useMemo } from 'react'
import { ArrowRight, BookOpen, Search, X } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Badge, Button, Card, SectionHeader, Tabs } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { LearningCategoryId } from '@/types'

function parseVisibleCount(raw: string | null, pageSize: number): number {
  if (!raw) return pageSize
  const parsed = Number.parseInt(raw, 10)
  if (!Number.isFinite(parsed) || parsed < pageSize) return pageSize
  return parsed
}

export function LearningPage() {
  const { store } = usePortfolio()
  const { pathname, search } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { learning } = store
  const searchInputId = useId()

  const categoryParam = searchParams.get('category')
  const selectedCategory: LearningCategoryId = learning.categories.some(
    (category) => category.id === categoryParam,
  )
    ? (categoryParam as LearningCategoryId)
    : 'all'
  const searchQuery = searchParams.get('q') ?? ''
  const visibleCount = parseVisibleCount(
    searchParams.get('count'),
    learning.pageSize,
  )

  const updateParams = (updates: {
    category?: LearningCategoryId
    q?: string
    count?: number
  }) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)

        if (updates.category !== undefined) {
          if (updates.category === 'all') next.delete('category')
          else next.set('category', updates.category)
        }

        if (updates.q !== undefined) {
          if (updates.q.length === 0) next.delete('q')
          else next.set('q', updates.q)
        }

        if (updates.count !== undefined) {
          if (updates.count <= learning.pageSize) next.delete('count')
          else next.set('count', String(updates.count))
        }

        return next
      },
      { replace: true },
    )
  }

  const handleCategoryChange = (category: LearningCategoryId) => {
    updateParams({ category, count: learning.pageSize })
  }

  const handleSearchChange = (value: string) => {
    updateParams({ q: value, count: learning.pageSize })
  }

  const handleLoadMore = () => {
    updateParams({ count: visibleCount + learning.pageSize })
  }

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return learning.items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false
      }
      if (!query) return true

      return (
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    })
  }, [learning.items, searchQuery, selectedCategory])

  const visibleArticles = useMemo(
    () => filteredArticles.slice(0, visibleCount),
    [filteredArticles, visibleCount],
  )

  const remainingCount = filteredArticles.length - visibleArticles.length
  const hasActiveSearch = searchQuery.trim().length > 0

  return (
    <section className="portfolio-section" aria-labelledby="all-learning-heading">
      <SectionHeader
        title={learning.pageTitle}
        subtitle={learning.pageSubtitle}
        headingId="all-learning-heading"
      />

      <div className="flex flex-col gap-3 mb-5">
        <search className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <label htmlFor={searchInputId} className="portfolio-sr-only">
              {learning.searchLabel}
            </label>
            <Search
              className="size-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={searchInputId}
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={learning.searchPlaceholder}
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="portfolio-input pl-9 pr-9"
            />
            {hasActiveSearch ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="portfolio-btn portfolio-btn-ghost px-1.5 py-1 absolute right-1.5 top-1/2 -translate-y-1/2"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <p className="portfolio-muted-text shrink-0">
            Showing {visibleArticles.length} of {filteredArticles.length} notes
          </p>
        </search>

        <Tabs
          items={learning.categories}
          activeId={selectedCategory}
          onChange={handleCategoryChange}
          ariaLabel="Filter learning notes by section"
          idPrefix="learning-filter"
        />
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`learning-filter-tab-${selectedCategory}`}
        className="flex flex-col gap-3"
      >
        {visibleArticles.length > 0 ? (
          <>
            {visibleArticles.map((article) => (
              <Card key={article.id} interactive as="article" className="p-0">
                <Link
                  to={`/learning/${article.slug}`}
                  state={{ from: `${pathname}${search}` }}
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
            ))}

            {remainingCount > 0 ? (
              <div className="pt-2 flex justify-center">
                <Button variant="secondary" onClick={handleLoadMore}>
                  {learning.loadMoreLabel} ({remainingCount} remaining)
                </Button>
              </div>
            ) : null}
          </>
        ) : (
          <Card className="text-center py-10">
            <p className="portfolio-muted-text">
              {hasActiveSearch
                ? learning.noResultsMessage
                : learning.emptyCategoryMessage}
            </p>
          </Card>
        )}
      </div>
    </section>
  )
}
