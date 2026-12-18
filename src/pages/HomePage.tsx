import { useState } from 'react'
import { Badge, Card, PdfViewerModal, SectionHeader } from '@/components/common'
import {
  CertificatesSection,
  ExperienceSection,
  HeroSection,
  LearningSection,
  ProjectsSection,
  TechStackSection,
} from '@/components/sections'
import { usePortfolio } from '@/hooks'
import type { CertificateItem } from '@/types'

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

  const handleOpenResume = () => {
    setActivePdf({
      title: store.profile.resume.viewerTitle,
      subtitle: store.profile.name,
      pdfUrl: store.profile.resume.pdfUrl,
      fileName: store.profile.resume.fileName,
      downloadLabel: store.profile.resume.downloadPdfLabel,
      missingPdfMessage: store.profile.resume.missingPdfLabel,
    })
  }

  const handleSelectCertificate = (cert: CertificateItem) => {
    setActivePdf({
      title: cert.title,
      subtitle: `${cert.issuer} · ${cert.issueDate}`,
      pdfUrl: cert.pdfUrl,
      fileName: cert.fileName,
      downloadLabel: store.certificates.downloadPdfLabel,
      missingPdfMessage: store.certificates.missingPdfLabel,
    })
  }

  return (
    <>
      <HeroSection onOpenResume={handleOpenResume} />

      {/* Step 5 slot: GitHub Contributions Heatmap */}
      <section className="portfolio-section" aria-labelledby="github-slot-heading">
        <SectionHeader
          title={store.github.sectionTitle}
          headingId="github-slot-heading"
        />
        <Card>
          <p className="portfolio-body-text">
            {githubState.data.totalContributions} {store.github.totalSuffix}{' '}
            <Badge variant="accent">{githubState.status}</Badge>
          </p>
        </Card>
      </section>

      <ExperienceSection />

      <TechStackSection />

      {/* Step 5 slot: LeetCode DSA Stats */}
      <section className="portfolio-section" aria-labelledby="dsa-slot-heading">
        <SectionHeader title={store.dsa.sectionTitle} headingId="dsa-slot-heading" />
        <Card>
          <p className="portfolio-body-text">
            {dsaState.data.totalSolved} {store.dsa.cards.solvedUnit} ·{' '}
            {dsaState.data.streak} {store.dsa.cards.streakUnit}{' '}
            <Badge variant="accent">{dsaState.status}</Badge>
          </p>
        </Card>
      </section>

      <ProjectsSection />

      <LearningSection />

      <CertificatesSection onSelectCertificate={handleSelectCertificate} />

      {/* Step 5 slot: Contact Section */}
      <section className="portfolio-section" aria-labelledby="contact-slot-heading">
        <SectionHeader
          title={store.contact.sectionTitle}
          headingId="contact-slot-heading"
          actionLabel="Open contact page"
          actionTo="/contact"
        />
        <p className="portfolio-muted-text">
          Contact cards & Web3Forms submission will be wired in Step 5.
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
