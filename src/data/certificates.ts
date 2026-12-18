import type { CertificatesSectionData } from '@/types'

export const certificatesData: CertificatesSectionData = {
  sectionTitle: 'Certificates',
  viewPdfLabel: 'View PDF',
  downloadPdfLabel: 'Download PDF',
  missingPdfLabel:
    'Certificate PDF not uploaded yet (place PDFs in public/certificates/ or import from @/assets/certificates/).',
  items: [
    {
      id: 'cert-fullstack',
      title: 'Full-Stack Web Development',
      issuer: 'Meta / Coursera',
      locationOrPlatform: 'Online',
      issueDate: '2025',
      pdfUrl: null,
      fileName: 'fullstack-web-development.pdf',
      credentialUrl: 'https://coursera.org',
    },
    {
      id: 'cert-typescript',
      title: 'Advanced TypeScript & React Patterns',
      issuer: 'Frontend Masters',
      locationOrPlatform: 'Online',
      issueDate: '2025',
      pdfUrl: null,
      fileName: 'advanced-typescript-react.pdf',
      credentialUrl: 'https://frontendmasters.com',
    },
    {
      id: 'cert-cloud',
      title: 'Cloud Foundations & Containers',
      issuer: 'AWS Training',
      locationOrPlatform: 'Online',
      issueDate: '2024',
      pdfUrl: null,
      fileName: 'aws-cloud-foundations.pdf',
      credentialUrl: 'https://aws.amazon.com/training',
    },
    {
      id: 'cert-dsa',
      title: 'Data Structures & Algorithms',
      issuer: 'Problem Solving Track',
      locationOrPlatform: 'Online',
      issueDate: '2024',
      pdfUrl: null,
      fileName: 'data-structures-algorithms.pdf',
    },
  ],
}
