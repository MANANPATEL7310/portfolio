import { useId } from 'react'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Share2,
} from 'lucide-react'
import { Button, Card, SectionHeader, SocialIcon } from '@/components/common'
import { useContactForm, usePortfolio } from '@/hooks'
import type { ContactInfoCard } from '@/types'

export interface ContactSectionProps {
  usePageHeading?: boolean
}

function ContactCardIcon({ id }: { id: ContactInfoCard['id'] }) {
  if (id === 'email') return <Mail className="size-4 text-accent" aria-hidden="true" />
  if (id === 'location') return <MapPin className="size-4 text-accent" aria-hidden="true" />
  return <Share2 className="size-4 text-accent" aria-hidden="true" />
}

export function ContactSection({ usePageHeading = false }: ContactSectionProps) {
  const { store } = usePortfolio()
  const { contact, profile } = store
  const {
    formConfig,
    values,
    errors,
    submitState,
    statusMessage,
    refs,
    handleChange,
    handleBotcheckChange,
    handleBlur,
    handleSubmit,
  } = useContactForm()

  const headingId = useId()
  const formHeadingId = useId()
  const nameId = useId()
  const nameErrorId = useId()
  const emailId = useId()
  const emailErrorId = useId()
  const messageId = useId()
  const messageErrorId = useId()

  return (
    <section className="portfolio-section" aria-labelledby={headingId}>
      <SectionHeader
        title={usePageHeading ? contact.pageTitle : contact.sectionTitle}
        subtitle={usePageHeading ? contact.pageSubtitle : undefined}
        headingId={headingId}
      />

      <div className="grid gap-4 md:grid-cols-2 md:items-stretch">
        <div className="flex h-full flex-col justify-between gap-4">
          {contact.infoCards.map((card) => (
            <Card
              key={card.id}
              className="flex flex-1 flex-col justify-center gap-1.5"
            >
              <div className="flex items-center gap-2">
                <ContactCardIcon id={card.id} />
                <h3 className="portfolio-card-title text-xs">{card.title}</h3>
              </div>

              {card.id === 'socials' ? (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {profile.socials.map((social) => {
                    const isEmail = social.id === 'email'
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target={isEmail ? undefined : '_blank'}
                        rel={isEmail ? undefined : 'noopener noreferrer'}
                        className="portfolio-btn portfolio-btn-secondary px-2.5 py-1 text-xs"
                      >
                        <SocialIcon platform={social.id} />
                        <span className="capitalize">{social.label}</span>
                      </a>
                    )
                  })}
                </div>
              ) : card.href ? (
                <a href={card.href} className="portfolio-link text-xs break-all">
                  {card.value}
                </a>
              ) : (
                <p className="portfolio-muted-text">{card.value}</p>
              )}
            </Card>
          ))}
        </div>

        <Card className="flex h-full flex-col">
          <h3 id={formHeadingId} className="portfolio-card-title capitalize mb-3">
            {formConfig.title}
          </h3>

          <form
            method="POST"
            action={formConfig.web3formsEndpoint}
            aria-labelledby={formHeadingId}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-3"
          >
            {/* Hidden honeypot field for spam protection */}
            <input
              type="text"
              name="botcheck"
              value={values.botcheck}
              onChange={(e) => handleBotcheckChange(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="portfolio-sr-only"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor={nameId} className="portfolio-card-title text-xs">
                  {formConfig.nameLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={refs.nameRef}
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder={formConfig.namePlaceholder}
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? nameErrorId : undefined}
                  className={`portfolio-input ${
                    errors.name ? 'portfolio-input-invalid' : ''
                  }`.trim()}
                />
                {errors.name ? (
                  <p
                    id={nameErrorId}
                    className="text-error text-xs inline-flex items-center gap-1"
                  >
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor={emailId} className="portfolio-card-title text-xs">
                  {formConfig.emailLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={refs.emailRef}
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder={formConfig.emailPlaceholder}
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? emailErrorId : undefined}
                  className={`portfolio-input ${
                    errors.email ? 'portfolio-input-invalid' : ''
                  }`.trim()}
                />
                {errors.email ? (
                  <p
                    id={emailErrorId}
                    className="text-error text-xs inline-flex items-center gap-1"
                  >
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={messageId} className="portfolio-card-title text-xs">
                {formConfig.messageLabel} <span aria-hidden="true">*</span>
              </label>
              <textarea
                ref={refs.messageRef}
                id={messageId}
                name="message"
                rows={4}
                required
                placeholder={formConfig.messagePlaceholder}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? messageErrorId : undefined}
                className={`portfolio-textarea ${
                  errors.message ? 'portfolio-input-invalid' : ''
                }`.trim()}
              />
              {errors.message ? (
                <p
                  id={messageErrorId}
                  className="text-error text-xs inline-flex items-center gap-1"
                >
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <div role="status" aria-live="polite" className="min-h-5">
              {statusMessage ? (
                <p
                  className={`text-xs inline-flex items-center gap-1.5 ${
                    submitState === 'success' ? 'text-success' : 'text-error'
                  }`}
                >
                  {submitState === 'success' ? (
                    <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{statusMessage}</span>
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={submitState === 'submitting'}
              className="w-full"
            >
              <span>
                {submitState === 'submitting'
                  ? formConfig.submittingLabel
                  : formConfig.submitLabel}
              </span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
