import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface NavProps {
  logo: ReactNode
}

const Nav = ({ logo }: NavProps) => {

  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Services', href: '/services' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 border-b border-slate-700 shadow-lg">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between flex-wrap">

        {/* Logo */}
        {logo}

        {/* Mobile View */}
        {/* Mobile View */}
<button
  type="button"
  onClick={() => setIsOpen(!isOpen)}
  className="md:hidden p-2 rounded-lg text-white hover:bg-white/10"
  aria-label={isOpen ? 'Close menu' : 'Open menu'}
  aria-expanded={isOpen}
  aria-controls="nav-menu"
>
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {isOpen ? (
      <path d="M6 6L18 18M18 6L6 18" />
    ) : (
      <path d="M4 6H20M4 12H20M4 18H20" />
    )}
  </svg>
</button>

        {/* Navigation Links */}
        <ul
          id="nav-menu"
          className={`
            ${isOpen ? 'flex' : 'hidden'}
            flex-col w-full mt-4 gap-2
            md:flex md:flex-row md:w-auto md:mt-0 md:gap-4
            text-sm sm:text-base font-medium
          `}
        >
          {navLinks.map((link) => {

            const isActive =
              pathname === link.href ||
              (link.href !== '/' &&
                pathname.startsWith(`${link.href}/`)) ||
              (link.href === '/blog' &&
                pathname.startsWith('/blogpost/'))

            return (
              <li key={link.name}>
                <Link
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block px-4 py-3 md:py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export default Nav