export type ThemeMode = 'dark' | 'light'

export type RoutePath = '/' | '/projects' | '/learning' | '/contact'

export interface NavLinkItem {
  id: string
  label: string
  path: RoutePath
}

export type SocialPlatformId = 'github' | 'linkedin' | 'email' | 'twitter'

export interface SocialLink {
  id: SocialPlatformId
  label: string
  href: string
  handle: string
}

export type ApiSyncStatus = 'idle' | 'revalidating' | 'fresh' | 'fallback' | 'error'

export interface CachedPayload<T> {
  data: T
  fetchedAt: number
  sourceKey: string
}

export interface PageMeta {
  title: string
  description: string
}
