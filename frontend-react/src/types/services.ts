export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface BaseSection {
  id: number;
}

export interface HeroSectionData extends BaseSection {
  __component: "sections.hero";
  eyebrow?: string | null;
  heading: string;
  description: string;
  image: StrapiMedia | null;
  buttonText?: string | null;
  buttonLink?: string | null;
}

export type ServiceIcon =
  | "cloud"
  | "devops"
  | "security"
  | "development"
  | "support"
  | "database";

export interface ServiceCard {
  id: number;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface ServicesSectionData extends BaseSection {
  __component: "sections.services";
  heading: string;
  description?: string | null;
  cards: ServiceCard[];
}

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
}

export interface FeaturesSectionData extends BaseSection {
  __component: "sections.features";
  heading: string;
  description?: string | null;
  items: FeatureItem[];
}

export interface TestimonialSectionData extends BaseSection {
  __component: "sections.testimonial";
  quote: string;
  customerName: string;
  company?: string | null;
  designation?: string | null;
}

export interface CTASectionData extends BaseSection {
  __component: "sections.cta";
  heading: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export type DynamicSection =
  | HeroSectionData
  | ServicesSectionData
  | FeaturesSectionData
  | TestimonialSectionData
  | CTASectionData;

export interface ServicesPageData {
  id: number;
  documentId: string;
  title: string;
  sections: DynamicSection[];
}

export interface ServicesPageResponse {
  data: ServicesPageData | null;
}