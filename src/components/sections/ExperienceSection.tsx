import { useMemo, useState } from 'react'
import { Calendar, MapPin } from 'lucide-react'
import { Card, Tabs } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { ExperienceTabId } from '@/types'

export function ExperienceSection() {
  const { store } = usePortfolio()
  const { tabs, items } = store.experience
  const [activeTab, setActiveTab] = useState<ExperienceTabId>(tabs[0]?.id ?? 'education')

  const visibleItems = useMemo(
    () => items.filter((item) => item.type === activeTab),
    [items, activeTab],
  )

  return (
    <section className="portfolio-section" aria-label="Education and Work experience">
      <Tabs
        items={tabs}
        activeId={activeTab}
        onChange={setActiveTab}
        ariaLabel="Experience category"
        idPrefix="experience"
        fullWidth
        className="mb-4"
      />

      <div
        role="tabpanel"
        aria-labelledby={`experience-tab-${activeTab}`}
        className="flex flex-col gap-3"
      >
        {visibleItems.map((entry) => (
          <Card key={entry.id} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="portfolio-card-title">{entry.organization}</h2>
                <p className="portfolio-body-text text-xs mt-0.5">{entry.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {entry.grade ? (
                  <span className="portfolio-badge-accent">{entry.grade}</span>
                ) : null}
                <span className="portfolio-badge">{entry.title}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 portfolio-muted-text">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5 text-accent" aria-hidden="true" />
                <span>{entry.timeline}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                <span>{entry.location}</span>
              </span>
            </div>

            <div>
              <p className="portfolio-card-title text-xs mb-1.5">{entry.detailsTitle}</p>
              <ul className="list-disc pl-5 flex flex-col gap-1 m-0">
                {entry.details.map((bullet, idx) => (
                  <li key={idx} className="portfolio-body-text text-xs">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
