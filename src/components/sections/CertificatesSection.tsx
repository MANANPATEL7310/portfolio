import { ArrowUpRight, FileText } from 'lucide-react'
import { Badge, Card, PdfThumbnail, SectionHeader } from '@/components/common'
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert) => (
          <Card
            key={cert.id}
            interactive
            as="article"
            className="p-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => onSelectCertificate(cert)}
              className="portfolio-cert-card w-full h-full text-left p-4 flex flex-col gap-3 cursor-pointer"
            >
              <PdfThumbnail
                pdfUrl={cert.pdfUrl}
                title={cert.title}
                hoverLabel={viewPdfLabel}
              />

              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="portfolio-card-title">{cert.title}</h3>
                  <p className="portfolio-muted-text mt-0.5">
                    {cert.issuer} · {cert.locationOrPlatform} · {cert.issueDate}
                  </p>
                </div>
                <Badge variant={cert.pdfUrl ? 'success' : 'default'}>PDF</Badge>
              </div>

              {cert.skills && cert.skills.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <Badge key={skill} variant="accent">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : null}

              <div className="mt-auto pt-2 border-t border-border flex items-center justify-between text-xs text-link font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="size-3.5" aria-hidden="true" />
                  <span>{viewPdfLabel}</span>
                </span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </div>
            </button>
          </Card>
        ))}
      </div>
    </section>
  )
}
