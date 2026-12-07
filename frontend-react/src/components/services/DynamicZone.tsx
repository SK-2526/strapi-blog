
import type { DynamicSection } from '../../types/strapi'

import HeroSection from './HeroSection'
import ServicesSection from './ServicesSection'
import FeatureSection from './FeatureSection'
import TestimonialSection from './TestimonialSection'
import CTASection from './CTASection'

interface Props {
  sections: DynamicSection[]
}

export default function DynamicZone({ sections }: Props) {

  if (!sections || sections.length === 0) {
    return null
  }

  return (
    <>
      {sections.map((section) => {

        const key = `${section.__component}-${section.id}`

        switch (section.__component) {

          case 'sections.hero':

            return (
              <HeroSection
                key={key}
                data={section}
              />
            )

          case 'sections.services':

            return (
              <ServicesSection
                key={key}
                data={section}
              />
            )

          case 'sections.feature':

            return (
              <FeatureSection
                key={key}
                data={section}
              />
            )

          case 'sections.testimonial':

            return (
              <TestimonialSection
                key={key}
                data={section}
              />
            )

          case 'sections.cta':

            return (
              <CTASection
                key={key}
                data={section}
              />
            )

          default:
            console.warn('Unsupported dynamic section:', section)
            return null
        }

      })}
    </>
  )
}