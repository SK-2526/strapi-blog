import type { CTASectionData } from '../../types/strapi'

interface Props {
  data: CTASectionData
}

export default function CTASection({ data }: Props) {
  return (
    <section className="bg-slate-950 px-6 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl px-6 py-14 md:py-20 text-center shadow-xl">

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            {data.heading}
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mt-5 leading-relaxed whitespace-pre-line">
            {data.description}
          </p>

          <a
            href={data.buttonLink}
            className="inline-flex items-center gap-3 mt-8 bg-white text-blue-700 font-semibold px-7 py-3 rounded-lg hover:bg-slate-100 transition"
          >
            {data.buttonText}

            {/* Arrow Icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>

          </a>

        </div>

      </div>

    </section>
  )
}