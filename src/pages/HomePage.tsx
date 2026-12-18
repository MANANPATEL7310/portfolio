import { useState } from 'react'
import { FileText } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  PdfViewerModal,
  SectionHeader,
} from '@/components/common'
import { usePortfolio } from '@/hooks'

interface ActivePdfState {
  title: string
  subtitle?: string
  pdfUrl: string | null
  fileName: string
  downloadLabel: string
  missingPdfMessage: string
}

export function HomePage() {
  const { store, githubState, dsaState } = usePortfolio()
  const [activePdf, setActivePdf] = useState<ActivePdfState | null>(null)

  const openResumePdf = () => {
    setActivePdf({
      title: store.profile.resume.viewerTitle,
      subtitle: store.profile.name,
      pdfUrl: store.profile.resume.pdfUrl,
      fileName: store.profile.resume.fileName,
      downloadLabel: store.profile.resume.downloadPdfLabel,
      missingPdfMessage: store.profile.resume.missingPdfLabel,
    })
  }

  return (
    <>
      <section className="portfolio-section">
        <SectionHeader
          title={store.profile.sectionTitle}
          subtitle={`${store.profile.name} · ${store.profile.role}`}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="portfolio-body-text max-w-2xl">{store.profile.aboutBio}</p>
          <Button variant="primary" onClick={openResumePdf}>
            <FileText className="size-3.5" aria-hidden="true" />
            <span>{store.profile.resume.viewPdfLabel}</span>
          </Button>
        </div>
      </section>

      <section className="portfolio-section">
        <SectionHeader title={store.github.sectionTitle} />
        <Card>
          <p className="portfolio-body-text">
            {githubState.data.totalContributions} {store.github.totalSuffix}{' '}
            <Badge variant="accent">{githubState.status}</Badge>
          </p>
        </Card>
      </section>

      <section className="portfolio-section">
        <SectionHeader title="Experience & Tech Stack" />
        <div className="grid gap-3 sm:grid-cols-2">
          <Card>
            <p className="portfolio-card-title">Education & Work</p>
            <p className="portfolio-muted-text mt-1">
              {store.experience.items.length} centralized entries configured
            </p>
          </Card>
          <Card>
            <p className="portfolio-card-title">{store.techStack.sectionTitle}</p>
            <p className="portfolio-muted-text mt-1">
              {store.techStack.tabs.length} categories · {store.techStack.items.length}{' '}
              skills
            </p>
          </Card>
        </div>
      </section>

      <section className="portfolio-section">
        <SectionHeader title={store.dsa.sectionTitle} />
        <Card>
          <p className="portfolio-body-text">
            {dsaState.data.totalSolved} {store.dsa.cards.solvedUnit} ·{' '}
            {dsaState.data.streak} {store.dsa.cards.streakUnit}{' '}
            <Badge variant="accent">{dsaState.status}</Badge>
          </p>
        </Card>
      </section>

      <section className="portfolio-section">
        <SectionHeader
          title={store.projects.sectionTitle}
          actionLabel={store.projects.viewAllLabel}
          actionTo={store.projects.viewAllPath}
        />
        <p className="portfolio-muted-text">
          Showing top {store.projects.homeLimit} featured projects (Step 4).
        </p>
      </section>

      <section className="portfolio-section">
        <SectionHeader
          title={store.learning.sectionTitle}
          actionLabel={store.learning.viewAllLabel}
          actionTo={store.learning.viewAllPath}
        />
        <p className="portfolio-muted-text">
          Showing top {store.learning.homeLimit} featured writings (Step 4).
        </p>
      </section>

      <section className="portfolio-section">
        <SectionHeader title={store.certificates.sectionTitle} />
        <div className="grid gap-3 sm:grid-cols-2">
          {store.certificates.items.map((cert) => (
            <Card key={cert.id} interactive className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="portfolio-card-title truncate">{cert.title}</p>
                <p className="portfolio-muted-text">
                  {cert.issuer} · {cert.issueDate}
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() =>
                  setActivePdf({
                    title: cert.title,
                    subtitle: `${cert.issuer} · ${cert.issueDate}`,
                    pdfUrl: cert.pdfUrl,
                    fileName: cert.fileName,
                    downloadLabel: store.certificates.downloadPdfLabel,
                    missingPdfMessage: store.certificates.missingPdfLabel,
                  })
                }
              >
                {store.certificates.viewPdfLabel}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="portfolio-section">
        <SectionHeader
          title={store.contact.sectionTitle}
          actionLabel="Open contact page"
          actionTo="/contact"
        />
        <p className="portfolio-muted-text">
          Contact cards & Web3Forms form ready for Step 5.
        </p>
      </section>

      <PdfViewerModal
        isOpen={activePdf !== null}
        onClose={() => setActivePdf(null)}
        title={activePdf?.title ?? ''}
        subtitle={activePdf?.subtitle}
        pdfUrl={activePdf?.pdfUrl ?? null}
        fileName={activePdf?.fileName ?? 'document.pdf'}
        downloadLabel={activePdf?.downloadLabel ?? 'Download PDF'}
        missingPdfMessage={activePdf?.missingPdfMessage ?? ''}
      />
    </>
  )
}
