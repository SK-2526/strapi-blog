import { Link, useParams } from 'react-router-dom'
import { useStrapi } from '../hooks/useStrapi'
import { mediaURL } from '../services/api'
import type { Article } from '../types/strapi'

export default function BlogPost() {

  const { slug } = useParams<{ slug: string }>()

  const { data: articles, loading, error } =
    useStrapi<Article[]>(
      `/articles?filters[slug][$eq]=${encodeURIComponent(slug || '')}&populate=*`
    )

  const article = articles?.[0]

  if (loading) {
    return <p className="p-6">Loading article...</p>
  }

  if (error) {
    return <p className="p-6">{error}</p>
  }

  if (!article) {
    return <p className="p-6">404 - Article not found</p>
  }

  // Keep your existing return JSX here
  return (
    <div className="min-h-screen bg-slate-800 py-8 px-4 sm:px-6 font-sans">

      <div className="max-w-2xl mx-auto">

        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center text-sm text-blue-400 hover:text-purple-400 transition-colors"
        >
          ← Back to Blogs
        </Link>

        {/* Article Card */}
        <article className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 sm:p-6 mt-4 shadow-lg">

          {/* Cover Image */}
          {article.cover?.url && (
            <div className="bg-slate-900/60 rounded-xl overflow-hidden mb-5">
              <img
                src={mediaURL(article.cover.url)}
                alt={article.cover.alternativeText || article.title}
                className="w-full h-48 sm:h-60 object-cover"
              />
            </div>
          )}

          {/* Category */}
          <span className="inline-block bg-blue-500/10 text-blue-300 text-xs font-medium px-3 py-1 rounded-full">
            {article.category?.name || 'Article'}
          </span>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100 mt-3 mb-3">
            {article.title}
          </h1>

          {/* Author and Date */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400 border-b border-slate-700 pb-4 mb-4">

            <span>
              By {article.author?.name || 'Admin'}
            </span>

            <span>•</span>

            <span>
              {new Date(
                article.publishedAt || article.createdAt
              ).toLocaleDateString('en-IN')}
            </span>

          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm md:text-base leading-7 whitespace-pre-line">
            {article.description}
          </p>

          {/* Explore Button */}
          <Link
            to="/blog"
            className="inline-block mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:opacity-90 transition-all"
          >
            Explore More Blogs →
          </Link>

        </article>
      </div>
    </div>
  )

}