import type { PortfolioStore } from '@/types'
import { certificatesData } from './certificates'
import { contactData } from './contact'
import { dsaData } from './dsa'
import { experienceData } from './experience'
import { githubData } from './github'
import { learningData } from './learning'
import { profileData } from './profile'
import { projectsData } from './projects'
import { footerData } from './quotes'
import { siteConfig } from './siteConfig'
import { techStackData } from './techStack'

export const portfolioStore: PortfolioStore = {
  siteConfig,
  profile: profileData,
  github: githubData,
  experience: experienceData,
  techStack: techStackData,
  dsa: dsaData,
  projects: projectsData,
  learning: learningData,
  certificates: certificatesData,
  contact: contactData,
  footer: footerData,
}

export {
  certificatesData,
  contactData,
  dsaData,
  experienceData,
  footerData,
  githubData,
  learningData,
  profileData,
  projectsData,
  siteConfig,
  techStackData,
}
