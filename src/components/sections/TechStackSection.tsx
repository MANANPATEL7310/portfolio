import { useMemo, useState, type CSSProperties } from 'react'
import { SectionHeader, Tabs, TechIcon } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { TechCategoryId } from '@/types'

export function TechStackSection() {
  const { store } = usePortfolio()
  const { sectionTitle, defaultTab, tabs, items } = store.techStack
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>(
    defaultTab ?? tabs[0]?.id ?? 'aiml',
  )

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === activeCategory),
    [items, activeCategory],
  )

  // Keep mobile at 2 columns and cap laptop/desktop at max 2 rows with balanced column widths
  const desktopCols =
    filteredItems.length <= 4
      ? Math.max(1, filteredItems.length)
      : Math.ceil(filteredItems.length / 2)

  const gridStyle = { '--tech-cols': desktopCols } as CSSProperties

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
        style={gridStyle}
        className="portfolio-tech-grid"
      >
        {filteredItems.map((tech) => (
          <div key={tech.id} className="portfolio-tech-tile">
            <TechIcon iconKey={tech.iconKey} className="size-7" />
            <span className="portfolio-card-title text-xs leading-tight break-words max-w-full">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
