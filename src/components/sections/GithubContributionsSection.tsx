import { useMemo } from 'react'
import { RefreshCw } from 'lucide-react'
import { Badge, Card, SectionHeader } from '@/components/common'
import { useGithubContributions } from '@/hooks'
import type { ContributionLevel, GithubContributionDay } from '@/types'

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

const LEGEND_LEVELS: ContributionLevel[] = [0, 1, 2, 3, 4]

interface HeatmapGridModel {
  paddedCells: Array<GithubContributionDay | null>
  monthLabels: Array<{ weekIndex: number; label: string }>
}

function buildHeatmapModel(days: GithubContributionDay[]): HeatmapGridModel {
  if (days.length === 0) {
    return { paddedCells: [], monthLabels: [] }
  }

  const firstDate = new Date(`${days[0].date}T00:00:00Z`)
  const leadingEmpty = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay()
  const paddedCells: Array<GithubContributionDay | null> = [
    ...Array.from({ length: leadingEmpty }, () => null),
    ...days,
  ]

  const monthLabels: Array<{ weekIndex: number; label: string }> = []
  let lastMonth = -1
  const totalWeeks = Math.ceil(paddedCells.length / 7)

  for (let week = 0; week < totalWeeks; week += 1) {
    const firstDayInWeek = paddedCells
      .slice(week * 7, week * 7 + 7)
      .find((entry): entry is GithubContributionDay => entry !== null)
    if (!firstDayInWeek) continue

    const parsed = new Date(`${firstDayInWeek.date}T00:00:00Z`)
    if (Number.isNaN(parsed.getTime())) continue

    const month = parsed.getUTCMonth()
    if (month !== lastMonth) {
      monthLabels.push({ weekIndex: week, label: MONTH_NAMES[month] })
      lastMonth = month
    }
  }

  return { paddedCells, monthLabels }
}

export function GithubContributionsSection() {
  const { config, data, status, isConfigured, refresh } = useGithubContributions()

  const { paddedCells, monthLabels } = useMemo(
    () => buildHeatmapModel(data.contributions),
    [data.contributions],
  )

  const monthByWeek = useMemo(() => {
    const map = new Map<number, string>()
    for (const item of monthLabels) {
      map.set(item.weekIndex, item.label)
    }
    return map
  }, [monthLabels])

  const totalWeeks = Math.ceil(paddedCells.length / 7)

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
    <section className="portfolio-section" aria-labelledby="github-heading">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <SectionHeader
          title={config.sectionTitle}
          subtitle={`${data.totalContributions} ${config.totalSuffix}`}
          headingId="github-heading"
          className="mb-0"
        />

        <div className="flex items-center gap-2">
          <Badge variant={statusVariant}>{statusLabel}</Badge>
          {isConfigured ? (
            <button
              type="button"
              onClick={refresh}
              disabled={status === 'revalidating'}
              aria-label="Refresh GitHub contributions"
              title="Refresh GitHub contributions"
              className="portfolio-btn portfolio-btn-secondary px-2 py-1.5"
            >
              <RefreshCw
                className={`size-3.5 ${status === 'revalidating' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            </button>
          ) : null}
        </div>
      </div>

      <Card className="flex flex-col gap-3">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex flex-col gap-1.5 min-w-max">
            {/* Month labels */}
            <div className="flex items-center pl-8">
              <div className="portfolio-heatmap-months">
                {Array.from({ length: totalWeeks }, (_, weekIdx) => (
                  <span
                    key={weekIdx}
                    className="portfolio-muted-text portfolio-heatmap-month-cell"
                  >
                    {monthByWeek.get(weekIdx) ?? ''}
                  </span>
                ))}
              </div>
            </div>

            {/* Weekday labels + contribution grid */}
            <div className="flex items-start gap-2">
              <div className="portfolio-heatmap-weekdays w-6 portfolio-muted-text text-right pr-1">
                <span className="portfolio-heatmap-weekday-label" />
                <span className="portfolio-heatmap-weekday-label">Mon</span>
                <span className="portfolio-heatmap-weekday-label" />
                <span className="portfolio-heatmap-weekday-label">Wed</span>
                <span className="portfolio-heatmap-weekday-label" />
                <span className="portfolio-heatmap-weekday-label">Fri</span>
                <span className="portfolio-heatmap-weekday-label" />
              </div>

              <div
                className="portfolio-heatmap-weeks"
                role="img"
                aria-label={`${data.totalContributions} ${config.totalSuffix}`}
              >
                {paddedCells.map((day, idx) =>
                  day ? (
                    <div
                      key={day.date}
                      data-level={day.level}
                      title={`${day.count} contributions on ${day.date}`}
                      className="portfolio-heatmap-cell portfolio-heatmap-cell-sized"
                    />
                  ) : (
                    <div
                      key={`pad-${idx}`}
                      className="portfolio-heatmap-cell-sized opacity-0"
                      aria-hidden="true"
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border">
          <p className="portfolio-muted-text">
            {isConfigured ? `@${data.username}` : config.emptyMessage}
          </p>

          <div className="flex items-center gap-1.5 portfolio-muted-text">
            <span>{config.legendLessLabel}</span>
            {LEGEND_LEVELS.map((level) => (
              <span
                key={level}
                data-level={level}
                className="portfolio-heatmap-cell portfolio-heatmap-cell-sized"
                aria-hidden="true"
              />
            ))}
            <span>{config.legendMoreLabel}</span>
          </div>
        </div>
      </Card>
    </section>
  )
}
