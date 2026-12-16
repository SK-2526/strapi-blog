import type { FeaturesSectionData } from '../../types/strapi'

interface Props {
  data: FeaturesSectionData
}

type HeadingTag= 'h1'| 'h2'|'h3'|'h4'

const headingClasses: Record<HeadingTag, string> = {
  h1: 'text-4xl sm:text-5xl md:text-6xl',
  h2: 'text-3xl sm:text-4xl md:text-4xl',
  h3: 'text-2xl sm:text-3xl md:text-3xl',
  h4: 'text-xl sm:text-2xl md:text-2xl'
}

export default function FeatureSection({ data }: Props) {
  
const heading= data.headingSettings?.heading || ''

const headingTag: HeadingTag= data.headingSettings?.headingTag || 'h2'

const HeadingTag= headingTag

  return (
    <section className="bg-slate-900 px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          {heading&&(
            <HeadingTag className={`${headingClasses[headingTag]} font-bold text-white text-center`}>
              {heading}
            </HeadingTag>
          )}  

          {data.description && (
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              {data.description}
            </p>
          )}

        </div>

        {/* Feature Items */}
        <div className="grid md:grid-cols-2 gap-6">

          {(data.item ?? []).map((item) => (

            <div
              key={item.id}
              className="flex items-start gap-5 bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
            >

              {/* Check Circle Icon */}
              <div className="shrink-0 bg-blue-500/10 rounded-full p-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-blue-400"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>

              <div>

                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-slate-400 leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}