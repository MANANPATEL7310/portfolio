import { useMemo, useState } from 'react'
import { SectionHeader, Tabs, TechIcon } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { TechCategoryId } from '@/types'

export function TechStackSection() {
  const { store } = usePortfolio()
  const { sectionTitle, tabs, items } = store.techStack
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>(
    tabs[0]?.id ?? 'frontend',
  )

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === activeCategory),
    [items, activeCategory],
  )

  return (
    <section className="portfolio-section" aria-labelledby="tech-stack-heading">
      <SectionHeader title={sectionTitle} headingId="tech-stack-heading" />

      <Tabs
        items={tabs}
        activeId={activeCategory}
        onChange={setActiveCategory}
        ariaLabel="Tech stack categories"
        idPrefix="tech-stack"
        fullWidth
        className="mb-4"
      />

      <div
        role="tabpanel"
        aria-labelledby={`tech-stack-tab-${activeCategory}`}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {filteredItems.map((tech) => (
          <div key={tech.id} className="portfolio-tech-tile">
            <TechIcon iconKey={tech.iconKey} className="size-7 text-accent" />
            <span className="portfolio-card-title text-xs">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
