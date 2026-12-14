import { Link } from 'react-router-dom'
import { useStrapi } from '../hooks/useStrapi'
import { mediaURL } from '../services/api'
import type { HomeData } from '../types/strapi'
import SEO from '../components/SEO'

export default function Home() {

  const { data: home, loading, error } =
    useStrapi<HomeData>('/home?populate[heroImage]=true&populate[seo][populate][shareImage]=true')
    
  if (loading) {
    return <p className="p-6">Loading...</p>
  }

  if (error || !home) {
    return <p className="p-6">{error || 'Home not found'}</p>
  }

  // Keep your existing return JSX here
  return (
    <>
    <SEO seo={home.seo} fallbackTitle={home.title} />

    <div className="min-h-screen bg-slate-900 px-6 py-16">

      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Hero Content */}
        <div>
          <span className="inline-block bg-blue-500/10 text-blue-400 text-sm px-4 py-2 rounded-full mb-6">
            Welcome to Our Blog
          </span>

          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-100 to-purple-400 bg-clip-text text-transparent leading-tight mb-6">
            {home.title}
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            {home.description}
          </p>

          <div className="flex flex-wrap gap-4">
  
           <Link to='/blog' className='bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-all'>
           Explore Blogs
           </Link>  

            <Link
              to="/about"
              className="border border-slate-600 text-slate-200 px-6 py-3 rounded-xl hover:bg-slate-800 transition-all"
            >
              About Us
            </Link>

          </div>
        </div>

        {/* Hero Image */}
        {home.heroImage?.url && (
        <img
            src={mediaURL(home.heroImage.url)}
            className="w-full h-96 md:h-96 lg:h-[499px] object-cover rounded-xl"
            alt={home.heroImage.alternativeText || home.title}
            fetchPriority="high"
        />
        )}

      </section>
    </div>
  </>
  )
}