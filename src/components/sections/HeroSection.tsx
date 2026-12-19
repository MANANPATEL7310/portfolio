import { useState } from 'react'
import { Expand, FileText, GraduationCap, Mail, MapPin, User } from 'lucide-react'
import {
  Button,
  Card,
  ImageViewerModal,
  SocialIcon,
} from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { HeroMetaItem } from '@/types'

export interface HeroSectionProps {
  onOpenResume: () => void
}

function MetaIcon({ id }: { id: HeroMetaItem['id'] }) {
  if (id === 'location') return <MapPin className="size-3.5 text-accent" aria-hidden="true" />
  if (id === 'email') return <Mail className="size-3.5 text-accent" aria-hidden="true" />
  return <GraduationCap className="size-3.5 text-accent" aria-hidden="true" />
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { store } = usePortfolio()
  const { profile, siteConfig } = store
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false)

  return (
    <section className="portfolio-section" aria-labelledby="hero-heading">
      <div className="flex flex-col md:flex-row gap-5 items-start">
        {profile.avatarUrl ? (
          <button
            type="button"
            onClick={() => setIsAvatarModalOpen(true)}
            aria-label={`View ${profile.name} photo`}
            className="portfolio-avatar-frame portfolio-avatar-interactive mx-auto md:mx-0"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.avatarAlt}
              className="portfolio-avatar-img h-full w-full object-cover object-top"
            />
            <span className="portfolio-avatar-hint" aria-hidden="true">
              <Expand className="size-3" />
            </span>
          </button>
        ) : (
          <div className="portfolio-avatar-frame mx-auto md:mx-0">
            <div className="flex flex-col items-center justify-center gap-1.5 text-center px-3">
              <User className="size-8 text-accent" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-wider text-primary">
                {siteConfig.brandInitials}
              </span>
              <span className="portfolio-muted-text">{profile.role}</span>
            </div>
          </div>
        )}

        <div className="flex-1 w-full flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 id="hero-heading" className="text-xl font-bold tracking-tight text-primary">
              {profile.name}
            </h1>
            <span className="portfolio-muted-text">{profile.role}</span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {profile.metaItems.map((item) => (
              <Card key={item.id} className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <MetaIcon id={item.id} />
                  <span className="portfolio-card-title text-xs">{item.label}</span>
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="portfolio-link text-xs truncate"
                    title={item.value}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="portfolio-muted-text truncate" title={item.value}>
                    {item.value}
                  </p>
                )}
              </Card>
            ))}
          </div>

          <Card className="flex flex-col gap-1.5">
            <h2 className="portfolio-card-title text-xs capitalize">
              {profile.aboutTitle}
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 m-0">
              {profile.aboutBio.map((line, idx) => (
                <li
                  key={idx}
                  className={`portfolio-body-text text-xs sm:text-sm ${
                    line.highlight ? 'font-semibold text-primary' : ''
                  }`.trim()}
                >
                  {line.text}
                </li>
              ))}
            </ul>
          </Card>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" onClick={onOpenResume}>
              <FileText className="size-3.5" aria-hidden="true" />
              <span className="capitalize">{profile.resume.label}</span>
            </Button>

            <nav aria-label="Social links" className="flex flex-wrap items-center gap-2">
              {profile.socials.map((social) => {
                const isEmail = social.id === 'email'
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isEmail ? undefined : '_blank'}
                    rel={isEmail ? undefined : 'noopener noreferrer'}
                    className="portfolio-btn portfolio-btn-secondary px-2.5 py-1.5 text-xs"
                  >
                    <SocialIcon platform={social.id} />
                    <span className="capitalize">{social.label}</span>
                  </a>
                )
              })}
            </nav>
          </div>
        </div>
      </div>

      <ImageViewerModal
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
        title={profile.name}
        subtitle={profile.role}
        imageUrl={profile.avatarUrl}
        imageAlt={profile.avatarAlt}
      />
    </section>
  )
}
