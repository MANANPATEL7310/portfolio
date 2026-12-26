import type { NavLinkItem, PageMeta, RoutePath, SocialLink } from './common'

export interface SiteConfig {
  brandName: string
  brandInitials: string
  navLinks: NavLinkItem[]
  ctaButton: {
    label: string
    path: RoutePath
  }
  themeToggleLabels: {
    switchToLight: string
    switchToDark: string
  }
  cache: {
    ttlMs: number
    githubStorageKey: string
    leetcodeStorageKey: string
  }
  pages: Record<RoutePath, PageMeta>
}

export interface HeroMetaItem {
  id: 'location' | 'email' | 'studying'
  label: string
  value: string
  href?: string
}

export interface ProfileBioLine {
  text: string
  highlight?: boolean
}

export interface ProfileData {
  name: string
  role: string
  avatarUrl: string | null
  avatarAlt: string
  sectionTitle: string
  aboutTitle: string
  aboutBio: ProfileBioLine[]
  metaItems: HeroMetaItem[]
  resume: {
    label: string
    pdfUrl: string | null
    fileName: string
    viewerTitle: string
    viewPdfLabel: string
    downloadPdfLabel: string
    missingPdfLabel: string
  }
  socials: SocialLink[]
}

export type ExperienceTabId = 'education' | 'work'

export interface ExperienceTab {
  id: ExperienceTabId
  label: string
}

export interface ExperienceItem {
  id: string
  type: ExperienceTabId
  title: string
  organization: string
  subtitle: string
  grade?: string
  timeline: string
  location: string
  detailsTitle: string
  details: string[]
}

export interface ExperienceSectionData {
  tabs: ExperienceTab[]
  items: ExperienceItem[]
}

export type TechCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'aiml'
  | 'languages'

export interface TechCategoryTab {
  id: TechCategoryId
  label: string
}

export interface TechStackItem {
  id: string
  name: string
  category: TechCategoryId
  iconKey: string
}

export interface TechStackSectionData {
  sectionTitle: string
  defaultTab?: TechCategoryId
  tabs: TechCategoryTab[]
  items: TechStackItem[]
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface GithubContributionDay {
  date: string
  count: number
  level: ContributionLevel
}

export interface GithubContributionsPayload {
  username: string
  totalContributions: number
  contributions: GithubContributionDay[]
  isFallback: boolean
}

export interface GithubSectionData {
  sectionTitle: string
  username: string
  apiEndpointBase: string
  emptyMessage: string
  totalSuffix: string
  legendLessLabel: string
  legendMoreLabel: string
  fallback: GithubContributionsPayload
}

export interface DsaCategorySummary {
  label: string
  count: number
}

export interface DsaStatsPayload {
  username: string
  totalSolved: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
  streak: number
  activeDays: number
  categoriesCount: number
  categoryLabel: string
  topCategories: DsaCategorySummary[]
  isFallback: boolean
}

export interface DsaSectionData {
  sectionTitle: string
  languageTag?: string
  username: string
  profileUrl: string
  apiEndpointBase: string
  cards: {
    solvedTitle: string
    solvedUnit: string
    streakTitle: string
    streakUnit: string
    categoriesTitle: string
  }
  fallback: DsaStatsPayload
}

export type ProjectCategory =
  | 'all'
  | 'fullstack'
  | 'aiml'
  | 'hackathon'
  | 'small-task'

export interface ProjectItem {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  tags: string[]
  category: Exclude<ProjectCategory, 'all'>
  featured: boolean
  year: string
  thumbnailUrl: string | null
  githubUrl?: string
  liveUrl?: string
}

export interface ProjectsSectionData {
  sectionTitle: string
  viewAllLabel: string
  viewAllPath: RoutePath
  homeLimit: number
  pageTitle: string
  pageSubtitle: string
  emptyCategoryMessage: string
  filterCategories: { id: ProjectCategory; label: string }[]
  items: ProjectItem[]
}

export type LearningCategoryId =
  | 'all'
  | 'AI/ML'
  | 'Backend'
  | 'DSA'
  | 'Web Networking'
  | 'Computer Networking'
  | 'Java Cheat Sheet'
  | 'JavaScript'

export interface LearningCategoryTab {
  id: LearningCategoryId
  label: string
}

export interface LearningArticle {
  id: string
  slug: string
  title: string
  date: string
  readTime: string
  category: Exclude<LearningCategoryId, 'all'>
  tags: string[]
  summary: string
  markdownUrl: string | null
  content: string[]
  featured: boolean
  externalUrl?: string
}

export interface LearningSectionData {
  sectionTitle: string
  viewAllLabel: string
  viewAllPath: RoutePath
  homeLimit: number
  pageSize: number
  pageTitle: string
  pageSubtitle: string
  searchLabel: string
  searchPlaceholder: string
  loadMoreLabel: string
  noResultsMessage: string
  categories: LearningCategoryTab[]
  emptyCategoryMessage: string
  backToLearningLabel: string
  backToHomeLabel: string
  loadingMarkdownLabel: string
  missingMarkdownLabel: string
  notFoundTitle: string
  notFoundSubtitle: string
  items: LearningArticle[]
}

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  locationOrPlatform: string
  issueDate: string
  pdfUrl: string | null
  fileName: string
  skills?: string[]
  credentialId?: string
  credentialUrl?: string
}

export interface CertificatesSectionData {
  sectionTitle: string
  viewPdfLabel: string
  downloadPdfLabel: string
  missingPdfLabel: string
  items: CertificateItem[]
}

export interface ContactInfoCard {
  id: 'email' | 'location' | 'socials'
  title: string
  value: string
  href?: string
}

export interface ContactSectionData {
  sectionTitle: string
  pageTitle: string
  pageSubtitle: string
  infoCards: ContactInfoCard[]
  form: {
    title: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submitLabel: string
    submittingLabel: string
    successMessage: string
    errorMessage: string
    missingKeyMessage: string
    web3formsEndpoint: string
    web3formsAccessKey: string
  }
}

export interface QuoteItem {
  id: string
  text: string
  author: string
}

export interface FooterData {
  quotes: QuoteItem[]
  copyrightOwner: string
}

export interface PortfolioStore {
  siteConfig: SiteConfig
  profile: ProfileData
  github: GithubSectionData
  experience: ExperienceSectionData
  techStack: TechStackSectionData
  dsa: DsaSectionData
  projects: ProjectsSectionData
  learning: LearningSectionData
  certificates: CertificatesSectionData
  contact: ContactSectionData
  footer: FooterData
}
