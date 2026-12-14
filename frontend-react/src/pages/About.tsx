import { Link } from 'react-router-dom'
import { useStrapi } from '../hooks/useStrapi'
import type { AboutData } from '../types/strapi'
import SEO from '../components/SEO'

export default function About() {

  const { data: about, loading, error } =
    useStrapi<AboutData>('/about?populate[seo][populate][shareImage]=true')

  if (loading) {
    return <p className="p-6">Loading...</p>
  }

  if (error || !about) {
    return <p className="p-6">{error || 'About not found'}</p>
  }

  // Keep your existing return JSX here
   return (
    <>
    <SEO seo={about.seo} fallbackTitle={about.title} />
    <div className="min-h-screen bg-slate-900 px-6 py-16">

      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-100 to-purple-200 bg-clip-text text-transparent mb-5">
            {about.title}
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-line">
            {about.description}
          </p>
        </div>

        {/* Mission Section */}
        <section className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-lg">

          <h2 className="text-2xl font-bold text-white mb-4">
            Our Mission
          </h2>

          <p className="text-slate-300 leading-relaxed whitespace-pre-line">
            {about.mission}
          </p>

        </section>

        {/* Explore Button */}
        <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
          
          <Link
              to="/"
              className="inline-flex items-center gap-2 border border-slate-600 text-slate-300 font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 hover:text-white hover:border-blue-400 transition-all"
                >
             ← Back
          </Link>

          <Link
            to="/blog"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-all"
          >
            Explore Our Blogs →
          </Link>
        </div>

      </div>
    </div>
   </>
  )
}