import type { ExperienceSectionData } from '@/types'

export const experienceData: ExperienceSectionData = {
  tabs: [
    { id: 'education', label: 'Education' },
    { id: 'work', label: 'Work' },
  ],
  items: [
    {
      id: 'edu-adani-university',
      type: 'education',
      title: 'University',
      organization: 'Adani University',
      subtitle: 'B.Tech. in CSE (AI & ML)',
      grade: 'CGPA: 8.90',
      timeline: '2024 - 2028',
      location: 'Ahmedabad, Gujarat, India',
      detailsTitle: 'Details',
      details: [
        'Specializing in Artificial Intelligence, Machine Learning, and Deep Learning alongside core Computer Science.',
        'Strong foundation in Data Structures & Algorithms, System Design, Operating Systems, and Database Management.',
        'Applying software engineering and full-stack skills to build practical AI/ML and scalable web projects.',
      ],
    },
    {
      id: 'work-open-to-opportunities',
      type: 'work',
      title: 'Seeking Opportunities',
      organization: 'Open to Technical Internships & Roles',
      subtitle: 'AI/ML Engineering, Deep Learning & Software Development',
      timeline: 'Available Now',
      location: 'Ahmedabad / Remote / Hybrid',
      detailsTitle: 'What I Bring',
      details: [
        'Actively seeking technical internships and entry-level engineering opportunities to contribute to real-world products and grow with a strong team.',
        'Eager to apply AI/ML, Deep Learning, Data Structures & Algorithms, and System Design skills to solve practical engineering problems.',
        'Bringing hands-on full-stack project experience, clean architecture habits, and a strong drive to learn and ship impactful software.',
      ],
    },
  ],
}
