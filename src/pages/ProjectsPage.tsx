import { useMemo, useState } from 'react'
import { Card, ProjectCard, SectionHeader, Tabs } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { ProjectCategory } from '@/types'

export function ProjectsPage() {
  const { store } = usePortfolio()
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all')

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return store.projects.items
    return store.projects.items.filter((item) => item.category === selectedCategory)
  }, [selectedCategory, store.projects.items])

  return (
    <section className="portfolio-section" aria-labelledby="all-projects-heading">
      <SectionHeader
        title={store.projects.pageTitle}
        subtitle={store.projects.pageSubtitle}
        headingId="all-projects-heading"
      />

      <Tabs
        items={store.projects.filterCategories}
        activeId={selectedCategory}
        onChange={setSelectedCategory}
        ariaLabel="Filter projects by category"
        idPrefix="projects-filter"
        className="mb-5"
      />

      {filteredProjects.length > 0 ? (
        <div
          role="tabpanel"
          aria-labelledby={`projects-filter-tab-${selectedCategory}`}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              showFullDescription
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-10">
          <p className="portfolio-muted-text">
            No projects found in this category yet.
          </p>
        </Card>
      )}
    </section>
  )
}
