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

// Services Page - Dynamic Zone Types

export interface StrapiMedia extends Media {
  id: number
  width?: number
  height?: number
}

export interface BaseSection {
  id: number
}

export interface HeroSectionData extends BaseSection {
  __component: 'sections.hero'
  eyebrow?: string | null
  heading: string
  description: string
  image: StrapiMedia | null
  buttonText?: string | null
  buttonLink?: string | null
}

export type ServiceIcon =
  | 'cloud'
  | 'devops'
  | 'security'
  | 'development'
  | 'support'
  | 'database'


export interface ServiceCard {
  id: number
  title: string
  description: string
  icon?: ServiceIcon | null 
  iconSvg?: string | null
}

export interface ServicesSectionData extends BaseSection {
  __component: 'sections.services'
  heading: string
  description?: string | null
  cards: ServiceCard[]
}

export interface FeatureItem {
  id: number
  title: string
  description: string
}

export interface FeaturesSectionData extends BaseSection {
  __component: 'sections.feature'
  heading: string
  description?: string | null
  item: FeatureItem[]
}

export interface TestimonialSectionData extends BaseSection {
  __component: 'sections.testimonial'
  quote: string
  customerName: string
  company?: string | null
  description?: string | null
}

export interface CTASectionData extends BaseSection {
  __component: 'sections.cta'
  heading: string
  description: string
  buttonText: string
  buttonLink: string
}

export type DynamicSection =
  | HeroSectionData
  | ServicesSectionData
  | FeaturesSectionData
  | TestimonialSectionData
  | CTASectionData

export interface ServicesPageData {
  id: number
  documentId: string
  title: string
  sections: DynamicSection[]
}