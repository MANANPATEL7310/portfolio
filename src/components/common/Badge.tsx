import type { ReactNode } from 'react'

export type BadgeVariant = 'default' | 'accent' | 'success' | 'warning' | 'error'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const BADGE_CLASS: Record<BadgeVariant, string> = {
  default: 'portfolio-badge',
  accent: 'portfolio-badge-accent',
  success: 'portfolio-badge-success',
  warning: 'portfolio-badge-warning',
  error: 'portfolio-badge-error',
}

export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  return <span className={`${BADGE_CLASS[variant]} ${className}`.trim()}>{children}</span>
}
