import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export interface SectionHeaderProps {
  title: string
  subtitle?: string
  actionLabel?: string
  actionTo?: string
  headingId?: string
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionTo,
  headingId,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 mb-4 ${className}`.trim()}>
      <div>
        <h2 id={headingId} className="portfolio-section-title">
          {title}
        </h2>
        {subtitle ? <p className="portfolio-muted-text mt-1">{subtitle}</p> : null}
      </div>

      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="portfolio-link inline-flex items-center gap-1 text-xs"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  )
}
