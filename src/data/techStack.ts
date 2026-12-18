import type { TechStackSectionData } from '@/types'

export const techStackData: TechStackSectionData = {
  sectionTitle: 'Tech Stack',
  tabs: [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'devops', label: 'DevOps' },
    { id: 'aiml', label: 'AI/ML' },
  ],
  items: [
    // Frontend
    { id: 'react', name: 'React', category: 'frontend', iconKey: 'react' },
    { id: 'typescript', name: 'TypeScript', category: 'frontend', iconKey: 'typescript' },
    { id: 'nextjs', name: 'Next.js', category: 'frontend', iconKey: 'nextjs' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', iconKey: 'tailwind' },
    { id: 'javascript', name: 'JavaScript', category: 'frontend', iconKey: 'javascript' },
    { id: 'html5', name: 'HTML5', category: 'frontend', iconKey: 'html5' },
    { id: 'css3', name: 'CSS3', category: 'frontend', iconKey: 'css3' },
    { id: 'vite', name: 'Vite', category: 'frontend', iconKey: 'vite' },

    // Backend
    { id: 'nodejs', name: 'Node.js', category: 'backend', iconKey: 'nodejs' },
    { id: 'express', name: 'Express.js', category: 'backend', iconKey: 'express' },
    { id: 'python', name: 'Python', category: 'backend', iconKey: 'python' },
    { id: 'fastapi', name: 'FastAPI', category: 'backend', iconKey: 'fastapi' },
    { id: 'graphql', name: 'GraphQL', category: 'backend', iconKey: 'graphql' },

    // Database
    { id: 'postgresql', name: 'PostgreSQL', category: 'database', iconKey: 'postgresql' },
    { id: 'mongodb', name: 'MongoDB', category: 'database', iconKey: 'mongodb' },
    { id: 'redis', name: 'Redis', category: 'database', iconKey: 'redis' },
    { id: 'prisma', name: 'Prisma', category: 'database', iconKey: 'prisma' },

    // DevOps
    { id: 'docker', name: 'Docker', category: 'devops', iconKey: 'docker' },
    { id: 'git', name: 'Git', category: 'devops', iconKey: 'git' },
    { id: 'githubactions', name: 'GitHub Actions', category: 'devops', iconKey: 'githubactions' },
    { id: 'linux', name: 'Linux', category: 'devops', iconKey: 'linux' },

    // AI/ML
    { id: 'pytorch', name: 'PyTorch', category: 'aiml', iconKey: 'pytorch' },
    { id: 'scikit', name: 'Scikit-Learn', category: 'aiml', iconKey: 'scikitlearn' },
    { id: 'langchain', name: 'LangChain', category: 'aiml', iconKey: 'langchain' },
    { id: 'huggingface', name: 'Hugging Face', category: 'aiml', iconKey: 'huggingface' },
  ],
}
