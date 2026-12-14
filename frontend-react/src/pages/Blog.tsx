import { Link } from 'react-router-dom'
import { useStrapi } from '../hooks/useStrapi'
import type { Article } from '../types/strapi'
import SEO from '../components/SEO'

export default function Blog() {

  const { data: articles, loading, error } =
    useStrapi<Article[]>('/articles?populate[category]=true&populate[seo][populate][shareImage]=true')

  if (loading) {
    return <p className="p-6">Loading articles...</p>
  }

  if (error) {
    return <p className="p-6">{error}</p>
  }

  // Keep your existing return JSX here
  return (
  <>
    <div className="min-h-screen bg-slate-800 px-6 py-12">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r text-white to-blue-100 bg-clip-text text-transparent">
          Explore Our Blogs
        </h1>
        <p className="text-slate-200 mt-3">
          Discover the latest articles, insights and stories.
        </p>
      </div>

      {/* Blog Cards */}
      <Link
          to="/about"
          className="inline-flex items-center text-md text-blue-100 hover:text-purple-400 transition-colors mb-2 ml-4"
           >
          ← Back to About
        </Link>
      
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {articles?.map((data) => (
          <div key={data.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">

            <span className="self-start bg-blue-500/10 text-blue-400 text-xs px-3 py-1 rounded-full mb-4">
              {data.category?.name || 'Article'}
            </span>

            <h2 className="text-xl font-bold text-white mb-3">
              {data.title}
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {data.description}
            </p>

            <div className="mt-auto border-t border-slate-800 pt-4">
              <p className="text-xs text-slate-300 mb-4">
                {new Date(data.publishedAt || data.createdAt).toLocaleDateString('en-IN')}
              </p>

              <Link to={`/blogpost/${data.slug}`}
                className="text-blue-400 font-semibold hover:text-purple-400 transition-colors" >
                Read Article →
              </Link>
            </div>

          </div>
        ))}
        <SEO fallbackTitle="Explore Blog" />
      </div>
    </div>
  </>
  )
}