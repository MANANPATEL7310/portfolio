import type { IconType } from 'react-icons'
import { FaEnvelope, FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import type { SocialPlatformId } from '@/types'

const SOCIAL_ICON_MAP: Record<SocialPlatformId, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
  twitter: FaXTwitter,
}

export interface SocialIconProps {
  platform: SocialPlatformId
  className?: string
}

export function SocialIcon({ platform, className = 'size-3.5' }: SocialIconProps) {
  const Icon = SOCIAL_ICON_MAP[platform]
  return <Icon className={className} aria-hidden="true" />
}
