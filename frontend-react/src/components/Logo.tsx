import { Link } from 'react-router-dom'
import { useStrapi } from '../hooks/useStrapi'
import { mediaURL } from '../services/api'
import type { SiteSettingsData } from '../types/strapi'

export default function Logo() {

  const { data } = useStrapi<SiteSettingsData>(
    '/site-seeting?populate=logo'
  )

  const logo = data?.logo

  return (
    <Link to="/">
      {logo?.url ? (
        <img
          src={mediaURL(logo.url)}
          alt={logo.alternativeText || 'Website Logo'}
          className="h-18 w-auto object-contain"
        />
      ) : (
        <span className="text-xl font-bold text-white">
          My Blog
        </span>
      )}
    </Link>
  )
}