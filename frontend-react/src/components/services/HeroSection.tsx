
import type { HeroSectionData } from '../../types/strapi'

interface Props {
  data: HeroSectionData
}

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4'
const headingClasses: Record<HeadingTag, string> = {
  h1: 'text-4xl sm:text-5xl md:text-6xl',
  h2: 'text-3xl sm:text-4xl md:text-5xl',
  h3: 'text-2xl sm:text-3xl md:text-3xl',
  h4: 'text-xl sm:text-2xl md:text-2xl',
}

export default function HeroSection({ data }: Props) {

  // Get image from nested component
  const image = data.imageSettings?.image

  const imageUrl = image?.url
    ? image.url.startsWith('http')
      ? image.url
      : `${STRAPI_URL}${image.url}`
    : null

  // Default image position
  const imagePosition = data.imageSettings?.imagePosition ?? 'right'

  // Desktop Position
  const imageOrder = imagePosition === 'left' ? 'md:order-1' : 'md:order-2'

  // Content Order
  const contentOrder = imagePosition === 'left' ? 'md:order-2' : 'md:order-1'

   // Heading settings
  const headingSettings = data.headingSettings
  const HeadingTag: HeadingTag =
  headingSettings?.headingTag ?? 'h1'
   
    const heading = headingSettings?.heading ?? ''
    const highlightText = headingSettings?.highlightText
    const highlightColor = headingSettings?.highlightColor

    const highlightIndex = highlightText? heading.indexOf(highlightText): -1

  return (
    <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-6 py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Hero Image */}
        {imageUrl && (
          <div className={`order-1 flex justify-center ${imageOrder}`}>
            <img
              src={imageUrl}
              alt={image?.alternativeText || heading}
              className="w-full h-110 rounded-2xl max-w-7xl"
            />
          </div>
        )}

        {/* Hero Content */}
        <div className={`order-2 ${contentOrder}`}>

          {data.eyebrow && (
            <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold">
              {data.eyebrow}
            </span>
          )}

          <HeadingTag
            className={`${headingClasses[HeadingTag]} font-bold text-white leading-tight mt-4`}
          >
            {highlightIndex >= 0 && highlightText ? (
              <>
                {heading.slice(0, highlightIndex)}
                <span style={{ color: highlightColor }}>
                  {highlightText}
                </span>
                {heading.slice(highlightIndex + highlightText.length)}
              </>
            ) : (
              heading
            )}
          </HeadingTag>

          <p className="text-slate-300 text-lg leading-relaxed mt-6 whitespace-pre-line">
            {data.description}
          </p>

          {data.buttonText && data.buttonLink && (
            <a
              href={data.buttonLink}
              className="inline-block mt-8 px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            >
              {data.buttonText}
            </a>
          )}

        </div>

      </div>

    </section>
  )
}
