import type { ProfileData } from '@/types'
import profileAvatar from '@/assets/profile/Passport-size-professional.png'

export const profileData: ProfileData = {
  name: 'Manan Patel',
  role: 'AI/ML & Software Engineer',
  avatarUrl: profileAvatar,
  avatarAlt: 'Manan Patel portrait',
  sectionTitle: 'Hero Section',
  aboutTitle: 'about me',
  aboutBio: [
    {
      text: 'I am a pre-final year student at Adani University.',
    },
    {
      text: 'Software Engineer focused on AI/ML systems and intelligent applications, backed by strong foundations in Data Structures & Algorithms, System Design, and end-to-end product development.',
    },
    {
      text: 'Currently focused on seeking impactful opportunities and building real-world projects in AI/ML and Deep Learning.',
      highlight: true,
    },
  ],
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
      href: 'https://github.com/MANANPATEL7310',
      handle: '@MANANPATEL7310',
    },
    {
      id: 'linkedin',
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/manan-patel-753560348/',
      handle: 'in/manan-patel-753560348/',
    },
    {
      id: 'email',
      label: 'email',
      href: 'mailto:mananpatel7310@gmail.com',
      handle: 'mananpatel7310@gmail.com',
    },
    {
      id: 'twitter',
      label: 'twitter',
      href: 'https://x.com/MANANPATEL5079',
      handle: '@MANANPATEL5079',
    },
  ],
}
