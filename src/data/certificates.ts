import type { CertificatesSectionData } from '@/types'

export const certificatesData: CertificatesSectionData = {
  sectionTitle: 'Certificates',
  viewPdfLabel: 'View PDF',
  downloadPdfLabel: 'Download PDF',
  missingPdfLabel:
    'Certificate PDF not uploaded yet (place PDFs in public/certificates/ or import from @/assets/certificates/).',
  items: [
    {
      id: 'cert-prime-aiml',
      title: 'Prime AI/ML Batch',
      issuer: 'Apna College',
      locationOrPlatform: 'Online',
      issueDate: '2026',
      skills: ['AI/ML', 'Deep Learning', 'Python'],
      pdfUrl:
        '/certificates/certificate-prime-aiml-batch-6b22461c690f8cdc3f0a0d19.pdf',
      fileName: 'certificate-prime-aiml.pdf',
    },
    {
      id: 'cert-delta-webdev',
      title: 'Delta Full-Stack Web Development',
      issuer: 'Apna College',
      locationOrPlatform: 'Online',
      issueDate: '2026',
      skills: ['Full-Stack', 'React', 'Node.js'],
      pdfUrl: '/certificates/Delta%20Web%20Development%20Certificate.pdf',
      fileName: 'Delta-Web-Development-Certificate.pdf',
    },
    {
      id: 'cert-dsa-java',
      title: 'Alpha DSA with Java',
      issuer: 'Apna College',
      locationOrPlatform: 'Online',
      issueDate: '2026',
      skills: ['DSA', 'Java', 'Algorithms'],
      pdfUrl: '/certificates/DSA-Java-apnaCollege-certificate.pdf',
      fileName: 'DSA-Java-apnaCollege-certificate.pdf',
    },

  ],
}
