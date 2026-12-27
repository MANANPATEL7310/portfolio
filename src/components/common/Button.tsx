import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface BaseButtonProps {
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined
    href?: undefined
  }

type RouterLinkButtonProps = BaseButtonProps & {
  to: string
  href?: undefined
  state?: unknown
  onClick?: () => void
  'aria-label'?: string
}

type ExternalLinkButtonProps = BaseButtonProps & {
  href: string
  to?: undefined
  target?: string
  rel?: string
  download?: string | boolean
  'aria-label'?: string
}

export type ButtonProps =
  | NativeButtonProps
  | RouterLinkButtonProps
  | ExternalLinkButtonProps

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'portfolio-btn portfolio-btn-primary',
  secondary: 'portfolio-btn portfolio-btn-secondary',
  ghost: 'portfolio-btn portfolio-btn-ghost',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = `${VARIANT_CLASS[variant]} ${className}`.trim()

  if ('to' in rest && rest.to !== undefined) {
    const { to, state, onClick, 'aria-label': ariaLabel } = rest
    return (
      <Link
        to={to}
        state={state}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    )
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, target, rel, download, 'aria-label': ariaLabel } = rest
    const safeRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel
    return (
      <a
        href={href}
        target={target}
        rel={safeRel}
        download={download}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
