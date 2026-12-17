export interface SEOData {
  metaTitle?: string
  metaDescription?: string
  canonicalURL?: string
  metaRobots?: string
  keywords?: string

  shareImage?: {
    url: string
    alternativeText?: string
  } | null
}

export interface Media {
  url: string
  alternativeText?: string | null
}

export interface HomeData {
  id: number
  title: string
  description: string
  heroImage?: Media | null
  seo?: SEOData | null
}

export interface AboutData {
  id: number
  title: string
  description: string
  mission: string
  seo?: SEOData | null
}

export interface Article {
  id: number
  documentId?: string
  title: string
  description: string
  slug: string
  createdAt: string
  publishedAt?: string | null
  seo?: SEOData | null

  category?: {
    name: string
  } | null

  author?: {
    name: string
  } | null

  cover?: Media | null
}

export interface SiteSettingsData {        //Logo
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

export interface LinkSettings {
  enabled: boolean;
  url?: string;
  openInNewTab?: boolean;
}

export interface HeadingSettings {
  heading: string | null
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | null
  highlightText?: string
  highlightColor?: string
  
  linkSettings?: LinkSettings;
}

export interface HeroSectionData extends BaseSection {
  __component: 'sections.hero'
  eyebrow?: string | null
  // heading: string
  headingSettings?: HeadingSettings | null
  description: string
  buttonText?: string | null
  buttonLink?: string | null
  imageSettings?: {
  image: StrapiMedia | null
  imagePosition: "left" | "right" | null;
         };
}

export interface ServiceCard {
  id: number
  title: string
  description: string
  icon?: StrapiMedia | null
  iconSvg?: string | null
}

export interface ServicesSectionData extends BaseSection {
  __component: 'sections.services'
  headingSettings: HeadingSettings 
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
  headingSettings: HeadingSettings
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
  seo?: SEOData | null
}