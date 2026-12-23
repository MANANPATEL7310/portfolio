import { FaJava } from 'react-icons/fa6'
import { ExternalLink, Flame, Layers, RefreshCw, Trophy } from 'lucide-react'
import { Badge, Card } from '@/components/common'
import { useLeetCodeStats } from '@/hooks'

export function DsaSection() {
  const { config, data, status, isConfigured, refresh } = useLeetCodeStats()

  const statusLabel =
    status === 'revalidating'
      ? 'Syncing...'
      : data.isFallback
        ? 'Preview'
        : 'Live'

  const statusVariant =
    status === 'revalidating'
      ? 'warning'
      : data.isFallback
        ? 'default'
        : 'success'

  return (
    <section className="portfolio-section" aria-labelledby="dsa-heading">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="dsa-heading" className="portfolio-section-title">
            {config.sectionTitle}
          </h2>
          {config.languageTag ? (
            <span className="portfolio-badge-accent inline-flex items-center gap-1">
              <FaJava className="size-3" aria-hidden="true" />
              <span>{config.languageTag}</span>
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={statusVariant}>{statusLabel}</Badge>
          {isConfigured ? (
            <button
              type="button"
              onClick={refresh}
              disabled={status === 'revalidating'}
              aria-label="Refresh LeetCode stats"
              title="Refresh LeetCode stats"
              className="portfolio-btn portfolio-btn-secondary px-2 py-1.5"
            >
              <RefreshCw
                className={`size-3.5 ${status === 'revalidating' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>
          ) : null}
          <a
            href={config.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link inline-flex items-center gap-1 text-xs"
          >
            <span>Profile</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="portfolio-card-title text-xs">
              {config.cards.solvedTitle}
            </span>
            <Trophy className="size-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-lg font-bold text-primary">
            {data.totalSolved}{' '}
            <span className="portfolio-muted-text font-normal">
              {config.cards.solvedUnit}
            </span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="success">E {data.easySolved}</Badge>
            <Badge variant="warning">M {data.mediumSolved}</Badge>
            <Badge variant="error">H {data.hardSolved}</Badge>
          </div>
        </Card>

        <Card className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="portfolio-card-title text-xs">
              {config.cards.streakTitle}
            </span>
            <Flame className="size-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-lg font-bold text-primary">
            {data.streak}{' '}
            <span className="portfolio-muted-text font-normal">
              {config.cards.streakUnit}
            </span>
          </p>
          <p className="portfolio-muted-text">{data.activeDays} active days</p>
        </Card>

        <Card className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="portfolio-card-title text-xs">
              {config.cards.categoriesTitle}
            </span>
            <Layers className="size-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-lg font-bold text-primary">
            {data.categoriesCount}{' '}
            <span className="portfolio-muted-text font-normal">
              {data.categoryLabel}
            </span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {data.topCategories.map((topic) => (
              <Badge key={topic.label}>
                {topic.label} · {topic.count}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
