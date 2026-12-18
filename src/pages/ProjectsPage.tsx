import { useMemo, useState } from 'react'
import { Badge, Card, SectionHeader, Tabs } from '@/components/common'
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
    <section className="portfolio-section">
      <SectionHeader
        title={store.projects.pageTitle}
        subtitle={store.projects.pageSubtitle}
      />

      <Tabs
        items={store.projects.filterCategories}
        activeId={selectedCategory}
        onChange={setSelectedCategory}
        ariaLabel="Filter projects by category"
        idPrefix="projects-filter"
        className="mb-4"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Card key={project.id} interactive className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="portfolio-card-title">{project.title}</h3>
              <Badge>{project.year}</Badge>
            </div>
            <p className="portfolio-muted-text flex-1">{project.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="accent">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
