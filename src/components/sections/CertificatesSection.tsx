import { Award, FileText } from 'lucide-react'
import { Badge, Button, Card, SectionHeader } from '@/components/common'
import { usePortfolio } from '@/hooks'
import type { CertificateItem } from '@/types'

export interface CertificatesSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void
}

export function CertificatesSection({
  onSelectCertificate,
}: CertificatesSectionProps) {
  const { store } = usePortfolio()
  const { sectionTitle, viewPdfLabel, items } = store.certificates

  return (
    <section className="portfolio-section" aria-labelledby="certificates-heading">
      <SectionHeader title={sectionTitle} headingId="certificates-heading" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert) => (
          <Card key={cert.id} interactive as="article" className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="rounded-sm bg-accent-soft p-2 text-accent">
                <Award className="size-4" aria-hidden="true" />
              </div>
              <Badge variant={cert.pdfUrl ? 'success' : 'default'}>PDF</Badge>
            </div>

            <div className="flex-1">
              <h3 className="portfolio-card-title">{cert.title}</h3>
              <p className="portfolio-muted-text mt-1">
                {cert.issuer} · {cert.locationOrPlatform}
              </p>
              <p className="portfolio-muted-text mt-0.5">{cert.issueDate}</p>
            </div>

            <Button
              variant="secondary"
              onClick={() => onSelectCertificate(cert)}
              className="w-full"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <span>{viewPdfLabel}</span>
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}
