import type { ProfileData } from '@/types'
import profileAvatar from '@/assets/profile/Passport-size-professional.png'

export const profileData: ProfileData = {
  name: 'Manan Patel',
  role: 'AI / ML  &  Software Engineer',
  avatarUrl: profileAvatar,
  avatarAlt: 'Manan Patel portrait',
  sectionTitle: 'Hero Section',
  aboutTitle: 'about me',
  aboutBio:
    'Software Engineer specializing in AI/ML integration, scalable system design, and algorithmic problem solving—applying full-stack engineering experience to build reliable, intelligent products.',
  metaItems: [
    {
      id: 'location',
      label: 'Location',
      value: 'Ahmedabad, Gujarat, India',
    },
    {
      id: 'email',
      label: 'Email',
      value: 'mananpatel7310@gmail.com',
      href: 'mailto:mananpatel7310@gmail.com',
    },
    {
      id: 'studying',
      label: 'Studying',
      value: 'CSE (AI-ML) @ Adani University',
    },
  ],
  resume: {
    label: 'resume',
    // Place your resume file at public/resume.pdf (or import a PDF from @/assets/profile/)
    pdfUrl: '/Manan-resume.pdf',
    fileName: 'Manan_Patel_Resume.pdf',
    viewerTitle: 'Resume (PDF)',
    viewPdfLabel: 'View Resume PDF',
    downloadPdfLabel: 'Download PDF',
    missingPdfLabel: 'Resume PDF not uploaded yet (place it at public/resume.pdf).',
  },
  socials: [
    {
      id: 'github',
      label: 'github',
      href: 'https://github.com/mananpatel',
      handle: '@mananpatel',
    },
    {
      id: 'linkedin',
      label: 'linkedin',
      href: 'https://linkedin.com/in/mananpatel',
      handle: 'in/mananpatel',
    },
    {
      id: 'email',
      label: 'email',
      href: 'mailto:mananpatel@example.com',
      handle: 'mananpatel@example.com',
    },
    {
      id: 'twitter',
      label: 'twitter',
      href: 'https://x.com/mananpatel',
      handle: '@mananpatel',
    },
  ],
}
