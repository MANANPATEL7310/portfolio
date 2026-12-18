import type { CertificatesSectionData } from '@/types'

export const certificatesData: CertificatesSectionData = {
  sectionTitle: 'Certificates',
  items: [
    {
      id: 'cert-fullstack',
      title: 'Full-Stack Web Development',
      issuer: 'Meta / Coursera',
      locationOrPlatform: 'Online',
      issueDate: '2025',
      credentialUrl: 'https://coursera.org',
      imageUrl: null,
    },
    {
      id: 'cert-typescript',
      title: 'Advanced TypeScript & React Patterns',
      issuer: 'Frontend Masters',
      locationOrPlatform: 'Online',
      issueDate: '2025',
      credentialUrl: 'https://frontendmasters.com',
      imageUrl: null,
    },
    {
      id: 'cert-cloud',
      title: 'Cloud Foundations & Containers',
      issuer: 'AWS Training',
      locationOrPlatform: 'Online',
      issueDate: '2024',
      credentialUrl: 'https://aws.amazon.com/training',
      imageUrl: null,
    },
    {
      id: 'cert-dsa',
      title: 'Data Structures & Algorithms',
      issuer: 'Problem Solving Track',
      locationOrPlatform: 'Online',
      issueDate: '2024',
      imageUrl: null,
    },
  ],
}
