import { useEffect, useState } from 'react'
import { fetchAPI } from '../services/api'
import type { ServicesPageData } from '../types/strapi'
import DynamicZone from '../components/services/DynamicZone'
import SEO from '../components/SEO'

export default function Services() {

  const [data, setData] = useState<ServicesPageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState <string | null>(null)

  useEffect(() => {

    const controller = new AbortController()

    const endpoint = '/service-page?' 
    + [
  'populate[seo][populate][shareImage]=true',

  'populate[sections][on][sections.hero][populate][headingSettings]=true&populate[sections][on][sections.hero][populate][imageSettings][populate][image]=true',

  'populate[sections][on][sections.services][populate][headingSettings][populate][linkSettings]=true&populate[sections][on][sections.services][populate][cards][populate][0]=icon',

  'populate[sections][on][sections.feature][populate][headingSettings]=true&populate[sections][on][sections.feature][populate][item]=true',

  'populate[sections][on][sections.testimonial]=true',

  'populate[sections][on][sections.cta]=true'

   ].join('&')

    fetchAPI<ServicesPageData | null>(
      endpoint,
      controller.signal
    )
      .then((result) => {
      console.log('Services Page Data:', result)
      setData(result)
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()

  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading services...
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-red-400 flex items-center justify-center">
        {error}
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        No services content available.
      </div>
    )
  }

  return (
    <>
    <SEO seo={data.seo} fallbackTitle="Services" />
    <main className="min-h-screen bg-slate-950 text-white">
      <DynamicZone sections={data.sections} />
    </main>
   </>
  )
}