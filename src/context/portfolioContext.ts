import { createContext } from 'react'
import type {
  ApiSyncStatus,
  DsaStatsPayload,
  ExperienceTabId,
  GithubContributionsPayload,
  PortfolioStore,
  TechCategoryId,
} from '@/types'

export interface LiveFeedState<T> {
  data: T
  status: ApiSyncStatus
  lastSyncedAt: number | null
  isCacheFresh: boolean
}

export interface PortfolioContextValue {
  store: PortfolioStore
  githubState: LiveFeedState<GithubContributionsPayload>
  dsaState: LiveFeedState<DsaStatsPayload>
  experienceTab: ExperienceTabId
  techStackTab: TechCategoryId
  updateGithubData: (payload: GithubContributionsPayload) => void
  setGithubStatus: (status: ApiSyncStatus) => void
  updateDsaData: (payload: DsaStatsPayload) => void
  setDsaStatus: (status: ApiSyncStatus) => void
  setExperienceTab: (tab: ExperienceTabId) => void
  setTechStackTab: (tab: TechCategoryId) => void
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null)
