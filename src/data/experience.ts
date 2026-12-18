import type { ExperienceSectionData } from '@/types'

export const experienceData: ExperienceSectionData = {
  tabs: [
    { id: 'education', label: 'Education' },
    { id: 'work', label: 'Work' },
  ],
  items: [
    {
      id: 'edu-gtu',
      type: 'education',
      title: 'University',
      organization: 'Gujarat Technological University',
      subtitle: 'B.E. in Computer Engineering',
      timeline: '2022 - 2026',
      location: 'Gujarat, India',
      detailsTitle: 'Details',
      details: [
        'Focused on Data Structures, Algorithms, Operating Systems, and Database Management.',
        'Built full-stack web projects and participated in hackathons and technical clubs.',
      ],
    },
    {
      id: 'work-fullstack-intern',
      type: 'work',
      title: 'Full-Stack Developer Intern',
      organization: 'Tech Studio (Placeholder)',
      subtitle: 'React, TypeScript & Node.js',
      timeline: 'May 2025 - Aug 2025',
      location: 'Remote',
      detailsTitle: 'Details',
      details: [
        'Developed modular React UI components backed by centralized state and REST APIs.',
        'Improved page load performance and reduced duplicate API calls using client-side caching.',
      ],
    },
  ],
}
