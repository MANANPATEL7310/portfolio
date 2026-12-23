import type { TechStackSectionData } from '@/types'

export const techStackData: TechStackSectionData = {
  sectionTitle: 'Tech Stack',
  defaultTab: 'aiml',
  tabs: [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'devops', label: 'DevOps' },
    { id: 'aiml', label: 'AI/ML' },
    { id: 'languages', label: 'Languages' },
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
    { id: 'flask', name: 'Flask', category: 'backend', iconKey: 'flask' },
    { id: 'graphql', name: 'GraphQL', category: 'backend', iconKey: 'graphql' },

    // Database
    { id: 'postgresql', name: 'PostgreSQL', category: 'database', iconKey: 'postgresql' },
    { id: 'mysql', name: 'MySQL', category: 'database', iconKey: 'mysql' },
    { id: 'mongodb', name: 'MongoDB', category: 'database', iconKey: 'mongodb' },
    { id: 'sqlite', name: 'SQLite', category: 'database', iconKey: 'sqlite' },
    { id: 'supabase', name: 'Supabase', category: 'database', iconKey: 'supabase' },
    { id: 'firebase', name: 'Firebase', category: 'database', iconKey: 'firebase' },
    { id: 'redis', name: 'Redis', category: 'database', iconKey: 'redis' },
    { id: 'prisma', name: 'Prisma', category: 'database', iconKey: 'prisma' },

    // DevOps
    { id: 'aws', name: 'AWS', category: 'devops', iconKey: 'aws' },
    { id: 'gcp', name: 'GCP', category: 'devops', iconKey: 'gcp' },
    { id: 'docker', name: 'Docker', category: 'devops', iconKey: 'docker' },
    { id: 'git', name: 'Git', category: 'devops', iconKey: 'git' },
    { id: 'github', name: 'GitHub', category: 'devops', iconKey: 'github' },
    { id: 'githubactions', name: 'GitHub Actions', category: 'devops', iconKey: 'githubactions' },
    { id: 'vercel', name: 'Vercel', category: 'devops', iconKey: 'vercel' },
    { id: 'render', name: 'Render', category: 'devops', iconKey: 'render' },
    { id: 'postman', name: 'Postman', category: 'devops', iconKey: 'postman' },
    { id: 'linux', name: 'Linux', category: 'devops', iconKey: 'linux' },

    // AI/ML
    { id: 'pytorch', name: 'PyTorch', category: 'aiml', iconKey: 'pytorch' },
    { id: 'scikit', name: 'Scikit-Learn', category: 'aiml', iconKey: 'scikitlearn' },
    { id: 'opencv', name: 'OpenCV', category: 'aiml', iconKey: 'opencv' },
    { id: 'seaborn', name: 'Seaborn', category: 'aiml', iconKey: 'seaborn' },
    { id: 'streamlit', name: 'Streamlit', category: 'aiml', iconKey: 'streamlit' },
    { id: 'gemini', name: 'Gemini', category: 'aiml', iconKey: 'gemini' },
    { id: 'groq', name: 'Groq', category: 'aiml', iconKey: 'groq' },
    { id: 'ollama', name: 'Ollama', category: 'aiml', iconKey: 'ollama' },
    { id: 'huggingface', name: 'Hugging Face', category: 'aiml', iconKey: 'huggingface' },
    { id: 'langchain', name: 'LangChain', category: 'aiml', iconKey: 'langchain' },
    { id: 'langgraph', name: 'LangGraph', category: 'aiml', iconKey: 'langgraph' },
    { id: 'modal', name: 'Modal', category: 'aiml', iconKey: 'modal' },
    { id: 'cloudflare', name: 'Cloudflare', category: 'aiml', iconKey: 'cloudflare' },
    { id: 'duckduckgo', name: 'DuckDuckGo', category: 'aiml', iconKey: 'duckduckgo' },
    { id: 'n8n', name: 'n8n', category: 'aiml', iconKey: 'n8n' },

    // Languages
    { id: 'lang-java', name: 'Java', category: 'languages', iconKey: 'java' },
    { id: 'lang-python', name: 'Python', category: 'languages', iconKey: 'python' },
    { id: 'lang-js', name: 'JavaScript', category: 'languages', iconKey: 'javascript' },
    { id: 'lang-ts', name: 'TypeScript', category: 'languages', iconKey: 'typescript' },
    { id: 'lang-c', name: 'C', category: 'languages', iconKey: 'c' },
  ],
}
