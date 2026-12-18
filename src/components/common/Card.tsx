import type { ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  interactive?: boolean
  as?: 'div' | 'article' | 'section'
  className?: string
}

export function Card({
  children,
  interactive = false,
  as: Component = 'div',
  className = '',
}: CardProps) {
  const baseClass = interactive ? 'portfolio-card-interactive' : 'portfolio-card'
  return <Component className={`${baseClass} ${className}`.trim()}>{children}</Component>
}
