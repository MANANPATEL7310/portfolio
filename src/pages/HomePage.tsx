import { useState } from 'react'
import { PdfViewerModal } from '@/components/common'
import {
  CertificatesSection,
  ContactSection,
  DsaSection,
  ExperienceSection,
  GithubContributionsSection,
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
  const { store } = usePortfolio()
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
      <GithubContributionsSection />
      <ExperienceSection />
      <TechStackSection />
      <DsaSection />
      <ProjectsSection />
      <LearningSection />
      <CertificatesSection onSelectCertificate={handleSelectCertificate} />
      <ContactSection />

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
