import { BarChart3, Code2, Zap } from 'lucide-react'
import type { IconType } from 'react-icons'
import { FaAws, FaJava } from 'react-icons/fa6'
import {
  SiC,
  SiCloudflare,
  SiCss,
  SiDocker,
  SiDuckduckgo,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiGraphql,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiLanggraph,
  SiLinux,
  SiModal,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpencv,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRender,
  SiScikitlearn,
  SiSqlite,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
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
  flask: SiFlask,
  graphql: SiGraphql,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  supabase: SiSupabase,
  firebase: SiFirebase,
  redis: SiRedis,
  prisma: SiPrisma,
  aws: FaAws,
  gcp: SiGooglecloud,
  docker: SiDocker,
  git: SiGit,
  github: SiGithub,
  githubactions: SiGithubactions,
  vercel: SiVercel,
  render: SiRender,
  postman: SiPostman,
  linux: SiLinux,
  pytorch: SiPytorch,
  scikitlearn: SiScikitlearn,
  opencv: SiOpencv,
  seaborn: BarChart3,
  streamlit: SiStreamlit,
  gemini: SiGooglegemini,
  groq: Zap,
  ollama: SiOllama,
  huggingface: SiHuggingface,
  langchain: SiLangchain,
  langgraph: SiLanggraph,
  modal: SiModal,
  cloudflare: SiCloudflare,
  duckduckgo: SiDuckduckgo,
  n8n: SiN8N,
  java: FaJava,
  c: SiC,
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
