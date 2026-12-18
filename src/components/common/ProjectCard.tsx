import { ExternalLink, FolderGit2 } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import type { ProjectItem } from '@/types'
import { Badge } from './Badge'
import { Card } from './Card'

export interface ProjectCardProps {
  project: ProjectItem
  showFullDescription?: boolean
}

export function ProjectCard({
  project,
  showFullDescription = false,
}: ProjectCardProps) {
  return (
    <Card interactive as="article" className="flex flex-col gap-3">
      <div className="portfolio-project-preview">
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <FolderGit2 className="size-6 text-accent" aria-hidden="true" />
            <span className="portfolio-muted-text font-mono truncate max-w-full">
              {project.slug}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-2">
        <h3 className="portfolio-card-title">{project.title}</h3>
        <Badge>{project.year}</Badge>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="accent">
            {tag}
          </Badge>
        ))}
      </div>

      <p className="portfolio-body-text text-xs flex-1">
        {showFullDescription ? project.description : project.summary}
      </p>

      {project.githubUrl || project.liveUrl ? (
        <div className="flex items-center gap-3 pt-1 border-t border-border">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="portfolio-link inline-flex items-center gap-1.5 text-xs"
            >
              <FaGithub className="size-3.5" aria-hidden="true" />
              <span>Code</span>
            </a>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live preview`}
              className="portfolio-link inline-flex items-center gap-1.5 text-xs"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span>Live</span>
            </a>
          ) : null}
        </div>
      ) : null}
    </Card>
  )
}
