import { Code2 } from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'

const TECH_ICON_MAP: Record<string, IconType> = {
  react: SiReact,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  vite: SiVite,
  nodejs: SiNodedotjs,
  express: SiExpress,
  python: SiPython,
  fastapi: SiFastapi,
  graphql: SiGraphql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  prisma: SiPrisma,
  docker: SiDocker,
  git: SiGit,
  githubactions: SiGithubactions,
  linux: SiLinux,
  pytorch: SiPytorch,
  scikitlearn: SiScikitlearn,
  langchain: SiLangchain,
  huggingface: SiHuggingface,
}

export interface TechIconProps {
  iconKey: string
  className?: string
}

export function TechIcon({ iconKey, className = 'size-6' }: TechIconProps) {
  const Icon = TECH_ICON_MAP[iconKey]
  const classes = `portfolio-tech-icon ${className}`.trim()

  if (!Icon) {
    return <Code2 data-tech={iconKey} className={classes} aria-hidden="true" />
  }
  return <Icon data-tech={iconKey} className={classes} aria-hidden="true" />
}
