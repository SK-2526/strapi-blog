import {
  Cloud,
  Workflow,
  ShieldCheck,
  Code2,
  Headset,
  Database
} from 'lucide-react'

import type {
  ServicesSectionData,
  ServiceIcon
} from '../../types/strapi'

interface Props {
  data: ServicesSectionData
}

const iconMap = {
  cloud: Cloud,
  devops: Workflow,
  security: ShieldCheck,
  development: Code2,
  support: Headset,
  database: Database
} satisfies Record<ServiceIcon, typeof Cloud>

export default function ServicesSection({ data }: Props) {

  return (
    <section className="bg-slate-800 px-6 py-15">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {data.heading}
          </h2>

          {data.description && (
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              {data.description}
            </p>
          )}

        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {(data.cards ?? []).map((card) => {

            const Icon = iconMap[card.icon] || Cloud

            return (
              <article
                key={card.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-14 h-14 bg-blue-600/10 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} className="text-blue-400" />
                </div>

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