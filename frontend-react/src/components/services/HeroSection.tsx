import type { HeroSectionData } from '../../types/strapi'

interface Props {
  data: HeroSectionData
}

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL 

export default function HeroSection({ data }: Props) {

  const imageUrl = data.image?.url
    ? data.image.url.startsWith('http')
      ? data.image.url
      : `${STRAPI_URL}${data.image.url}`
    : null

    //Default image position
    const imagePosition= data.imagePosition?? 'right'

    //Desktop Position
    const imageOrder= imagePosition === 'left'? 'md:order-1' : 'md:order-2'

    //Content Order
    const contentOrder= imagePosition === 'left'? 'md:order-2' : 'md:order-1'

  return (
    <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-6 py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Right Image */}
        {imageUrl && (
          <div className= {`order-1 flex justify-center ${imageOrder}`}>
            <img
              src={imageUrl}
              alt={data.image?.alternativeText || data.heading}
              className="w-full h-110 rounded-2xl max-w-7xl "
            />
          </div>
        )}
       
        {/* Left Content */}
        <div className={`order-2 ${contentOrder}`}>

          {data.eyebrow && (
            <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold">
              {data.eyebrow}
            </span>
          )}

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mt-4">
            {data.heading}
          </h1>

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