import { useMemo } from 'react'
import { ProjectCard, SectionHeader } from '@/components/common'
import { usePortfolio } from '@/hooks'

export function ProjectsSection() {
  const { store } = usePortfolio()
  const { sectionTitle, viewAllLabel, viewAllPath, homeLimit, items } = store.projects

  const featuredProjects = useMemo(() => {
    const featured = items.filter((item) => item.featured)
    const source = featured.length > 0 ? featured : items
    return source.slice(0, homeLimit)
  }, [items, homeLimit])

  return (
    <section className="portfolio-section" aria-labelledby="projects-heading">
      <SectionHeader
        title={sectionTitle}
        headingId="projects-heading"
        actionLabel={viewAllLabel}
        actionTo={viewAllPath}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
