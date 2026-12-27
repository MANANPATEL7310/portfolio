import { useMemo, type CSSProperties } from 'react'
import { SectionHeader, Tabs, TechIcon } from '@/components/common'
import { usePortfolio } from '@/hooks'

export function TechStackSection() {
  const { store, techStackTab, setTechStackTab } = usePortfolio()
  const { sectionTitle, tabs, items } = store.techStack

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === techStackTab),
    [items, techStackTab],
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
        activeId={techStackTab}
        onChange={setTechStackTab}
        ariaLabel="Tech stack categories"
        idPrefix="tech-stack"
        fullWidth
        className="mb-4"
      />

      <div
        role="tabpanel"
        aria-labelledby={`tech-stack-tab-${techStackTab}`}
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
