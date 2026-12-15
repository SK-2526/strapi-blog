
import DOMPurify from 'dompurify'

import type {
  ServicesSectionData
} from '../../types/strapi'

interface Props {
  data: ServicesSectionData
}

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4'

// Responsive heading styles
const headingClasses: Record<HeadingTag, string> = {
  h1: 'text-4xl sm:text-5xl md:text-6xl',
  h2: 'text-3xl sm:text-4xl md:text-5xl',
  h3: 'text-2xl sm:text-3xl md:text-3xl',
  h4: 'text-xl sm:text-2xl md:text-2xl'
}

// media icon URL from Strapi
function getMediaUrl(url?: string | null): string {

  if (!url) return ''

  try {
    const mediaUrl = new URL(url, STRAPI_URL)

    if (
      mediaUrl.protocol !== 'http:' &&
      mediaUrl.protocol !== 'https:'
    ) {
      return ''
    }

    return mediaUrl.href
  } catch {
    return ''
  }
}

// Extract SVG from Strapi custom icon picker
function getIconSvg(value?: string | null): string {

  if (!value) return ''

  let svg = value.trim()

  if (!svg.startsWith('<svg')) {
    try {
      const parsed = JSON.parse(svg)
      svg = parsed.svg || ''
    } catch {
      return ''
    }
  }

  if (!svg.trim().startsWith('<svg')) return ''

  return DOMPurify.sanitize(svg, {
    USE_PROFILES: { svg: true },
    FORBID_TAGS: ['style', 'foreignObject', 'use'],
    FORBID_ATTR: ['style']
  })
}

export default function ServicesSection({ data }: Props) {

  // Heading Settings from Strapi
  const heading = data.headingSettings?.heading || ''

  const headingTag: HeadingTag = data.headingSettings?.headingTag || 'h2'

  const HeadingTag = headingTag

  return (
    <section className="bg-slate-800 px-6 py-15">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          {heading && (
            <HeadingTag
              className={`${headingClasses[headingTag]} font-bold text-white text-center`}
            >
              {heading}
            </HeadingTag>
          )}

          {data.description && (
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              {data.description}
            </p>
          )}

        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {(data.cards ?? []).map((card) => {

            const svgIcon = getIconSvg(card.iconSvg)
            const mediaIcon = getMediaUrl(card.icon?.url)

            return (
              <article
                key={card.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >

                {(svgIcon || mediaIcon) && (
                  <div className="w-14 h-14 mb-6 rounded-xl bg-blue-500/10 flex items-center justify-center p-2">

                    {svgIcon ? (
                      <span
                        className="w-10 h-10 flex items-center justify-center text-blue-400
                        [&_svg]:!w-full [&_svg]:!h-full [&_svg]:max-w-full [&_svg]:max-h-full"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: svgIcon }}
                      />
                    ) : (
                      <img
                        src={mediaIcon}
                        alt=""
                        aria-hidden="true"
                        className="w-10 h-10 object-contain"
                        width={40}
                        height={40}
                      />
                    )}

                  </div>
                )}

                <h3 className="text-xl font-semibold text-white mb-3">
                  {card.title}
                </h3>

                <p className="text-slate-400 leading-relaxed whitespace-pre-line">
                  {card.description}
                </p>

              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}