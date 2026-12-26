import assetflowThumb from '@/assets/projects/assetflow.png'
import convoxThumb from '@/assets/projects/convox.png'
import founderguardThumb from '@/assets/projects/founderguard.png'
import globetrotterThumb from '@/assets/projects/globetrotter.png'
import stockTradingThumb from '@/assets/projects/stock-trading-platform.png'
import wanderlustThumb from '@/assets/projects/wanderlust.png'
import type { ProjectsSectionData } from '@/types'

export const projectsData: ProjectsSectionData = {
  sectionTitle: 'Projects',
  viewAllLabel: 'All projects',
  viewAllPath: '/projects',
  homeLimit: 3,
  pageTitle: 'All Projects',
  pageSubtitle:
    'Full-stack platforms, AI/ML builds, hackathon prototypes, and focused engineering tasks.',
  emptyCategoryMessage: 'Projects for this category will be added soon.',
  filterCategories: [
    { id: 'all', label: 'All' },
    { id: 'fullstack', label: 'Full-stack' },
    { id: 'aiml', label: 'AI-ML' },
    { id: 'hackathon', label: 'Hackathon' },
    { id: 'small-task', label: 'Small Task Based' },
  ],
  items: [
    // Full-stack (Top 3 featured on Home)
    {
      id: 'proj-convox',
      slug: 'convox',
      title: 'ConvoX',
      summary:
        'Real-time video meeting platform with hybrid WebRTC P2P/SFU engine, whiteboard sync, live captions, and scheduling.',
      description:
        'Full-stack video conferencing platform using a hybrid WebRTC engine that runs P2P for small rooms and upgrades to a LiveKit SFU for larger meetings, featuring scheduled invites with email reminders, live captions, collaborative whiteboard sync, and host controls.',
      tags: ['React', 'WebRTC', 'LiveKit', 'Node.js', 'Vite'],
      category: 'fullstack',
      featured: true,
      year: '2026',
      thumbnailUrl: convoxThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/ConvoX',
      liveUrl: 'https://convo-x-gray.vercel.app/',
    },
    {
      id: 'proj-globetrotter',
      slug: 'globetrotter',
      title: 'GlobeTrotter',
      summary:
        'Multi-city AI travel planner with dynamic INR budget engine, interactive itinerary builder, and timeline views.',
      description:
        'Next-generation multi-city travel planner built with TypeScript, React 19, Express, PostgreSQL, and Prisma in a Turborepo monorepo, featuring a dynamic INR budget engine, interactive itinerary builder, timeline views, and an AI Trip Copilot.',
      tags: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'AI Copilot'],
      category: 'fullstack',
      featured: true,
      year: '2026',
      thumbnailUrl: globetrotterThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/GlobeTrotter',
      liveUrl: 'https://globetrotter-planner.vercel.app/',
    },
    {
      id: 'proj-stock-trading-platform',
      slug: 'stock-trading-platform',
      title: 'Stock Trading Platform',
      summary:
        'Zerodha-style trading dashboard with real-time market simulation, buy/sell engine, holdings, funds, and live charts.',
      description:
        'Full-stack stock trading platform featuring real-time market simulation, secure authentication, a complete buy/sell trading engine, portfolio & holdings management, funds handling, automated news, and a React, Zustand, and Chart.js dashboard.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
      category: 'fullstack',
      featured: true,
      year: '2026',
      thumbnailUrl: stockTradingThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/Stock-Trading-Plateform',
      liveUrl: 'https://stock-trading-plateform.onrender.com/',
    },
    {
      id: 'proj-wanderlust',
      slug: 'wanderlust',
      title: 'Wanderlust',
      summary:
        'Airbnb-style stay & listing platform with full CRUD, Passport.js authentication, and Cloudinary media uploads.',
      description:
        'Full-stack rental marketplace built with Node.js, Express, MongoDB, EJS templates, Passport.js session authentication, and Cloudinary image storage.',
      tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Passport.js'],
      category: 'fullstack',
      featured: false,
      year: '2025',
      thumbnailUrl: wanderlustThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/wanderlust',
      liveUrl: 'https://wanderlust-rk9p.onrender.com/',
    },

    // Hackathon
    {
      id: 'proj-assetflow',
      slug: 'assetflow',
      title: 'AssetFlow',
      summary:
        'Enterprise asset and resource management platform for tracking, booking, maintenance, and role-based workflows.',
      description:
        'Built for Odoo Hackathon Gandhinagar—centralizes organizational asset tracking, conflict-checked allocation and booking, maintenance lifecycle enforcement, and RBAC audit trails.',
      tags: ['TypeScript', 'React', 'Express', 'RBAC', 'Hackathon'],
      category: 'hackathon',
      featured: false,
      year: '2026',
      thumbnailUrl: assetflowThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/AssetFlow',
      liveUrl: 'https://odoo-hack-gandhinagar-api.vercel.app/',
    },
    {
      id: 'proj-dealflow360',
      slug: 'dealflow360',
      title: 'DealFlow360',
      summary:
        'TypeScript-first React & Express monorepo application with JWT auth, Prisma ORM, and modular feature workflows.',
      description:
        'Full-stack hackathon application architected in a pnpm + Turborepo monorepo with React, Vite, Tailwind CSS, Express, JWT authentication, and Prisma-managed persistence.',
      tags: ['TypeScript', 'React', 'Express', 'Prisma', 'Turborepo'],
      category: 'hackathon',
      featured: false,
      year: '2026',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/MANANPATEL7310/DealFlow360',
    },
    {
      id: 'proj-fleetflow-odoo-gv',
      slug: 'fleetflow-odoo-gv',
      title: 'FleetFlow',
      summary:
        'Fleet and logistics operations web application built during the Odoo-GV hackathon virtual round.',
      description:
        'TypeScript and React application created for the Odoo-GV hackathon virtual round to streamline fleet tracking and operational workflows.',
      tags: ['TypeScript', 'React', 'Hackathon', 'Odoo-GV'],
      category: 'hackathon',
      featured: false,
      year: '2026',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/MANANPATEL7310/fleetflow-odoo-gv',
    },

    // Small Task Based
    {
      id: 'proj-founderguard',
      slug: 'founderguard',
      title: 'FounderGuard AI',
      summary:
        'Multi-model ML & LLM startup risk evaluation platform with failure pattern classification and strategic advice.',
      description:
        'Combines CatBoost, PyTorch, NLP, FastAPI, Groq LLM, and a Streamlit dashboard to evaluate startup risk signals, classify failure patterns, and generate grounded strategic recommendations.',
      tags: ['Python', 'CatBoost', 'FastAPI', 'Groq', 'Streamlit'],
      category: 'small-task',
      featured: false,
      year: '2026',
      thumbnailUrl: founderguardThumb,
      githubUrl: 'https://github.com/MANANPATEL7310/FounderGuard',
      liveUrl: 'https://founderguard-brtf4wwciz83tybrmqyszb.streamlit.app/',
    },
    {
      id: 'proj-unisched-ai',
      slug: 'unisched-ai',
      title: 'UniSched-AI',
      summary:
        'Deterministic university timetable scheduler powered by classical Constraint Satisfaction Problem (CSP) algorithms.',
      description:
        'Automated course, classroom, and faculty scheduler built with a pure Python CSP engine (MRV, Degree, LCV heuristics & AC-3 constraint propagation), FastAPI backend, and React + TypeScript UI.',
      tags: ['Python', 'FastAPI', 'TypeScript', 'React', 'CSP AI'],
      category: 'small-task',
      featured: false,
      year: '2026',
      thumbnailUrl: null,
      githubUrl: 'https://github.com/MANANPATEL7310/UniSched-AI',
    },
  ],
}
