export interface Media {
  url: string
  alternativeText?: string | null
}

export interface HomeData {
  id: number
  title: string
  description: string
  heroImage?: Media | null
}

export interface AboutData {
  id: number
  title: string
  description: string
  mission: string
}

export interface Article {
  id: number
  documentId?: string
  title: string
  description: string
  slug: string
  createdAt: string
  publishedAt?: string | null

  category?: {
    name: string
  } | null

  author?: {
    name: string
  } | null

  cover?: Media | null
}

export interface SiteSettingsData {
  id: number
  logo?: Media | null
}