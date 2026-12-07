import { Quote } from 'lucide-react'

import type {
  TestimonialSectionData
} from '../../types/strapi'

interface Props {
  data: TestimonialSectionData
}

export default function TestimonialSection({ data }: Props) {

  return (
    <section className="bg-slate-950 px-6 py-20">

      <div className="max-w-4xl mx-auto">

        <div className="bg-gradient-to-br from-slate-900 to-blue-950 border border-slate-800 rounded-3xl p-8 md:p-14 text-center">

          {/* Quote Icon */}
          <Quote
            size={48}
            className="text-blue-400 mx-auto mb-6"
          />

          {/* Customer Feedback */}
          <blockquote className="text-xl md:text-2xl text-slate-200 leading-relaxed italic whitespace-pre-line">

            &ldquo;{data.quote}&rdquo;

          </blockquote>

          {/* Customer Details */}
          <div className="mt-8">

            <div className="w-14 h-14 mx-auto rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold text-white mb-4">
              {data.customerName.charAt(0).toUpperCase()}
            </div>

            <h3 className="text-lg font-semibold text-white">
              {data.customerName}
            </h3>

            {(data.description || data.company) && (
              <p className="text-slate-400 mt-1">
                {[data.description, data.company]
                  .filter(Boolean)
                  .join(' | ')}
              </p>
            )}

          </div>

        </div>

      </div>

    </section>
  )
}