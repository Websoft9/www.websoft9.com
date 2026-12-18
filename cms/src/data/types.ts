export type AppSource = 'payload' | 'external'

export type AppStatus = 'online' | 'maintenance'

export interface AppCatalogItem {
  key: string
  name: string
  icon: string
  category: string
  tagline: string
  tags: string[]
  rating: number
  deploys: string
  version: string
  source: AppSource
  status: AppStatus
  featured?: boolean
  gradient?: string
  websiteUrl?: string
}

export interface AppCatalogResult {
  apps: AppCatalogItem[]
  cmsCount: number
  externalCount: number
  generatedAt: string
}
