import type { ReactNode } from 'react'
import {  Link, useLocation } from 'react-router-dom'

interface NavProps {
  logo: ReactNode
}

const Nav = ({ logo }: NavProps) => {

  const { pathname } = useLocation()

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Services', href: '/services' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 border-b border-slate-700 shadow-lg">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">

        {logo}

        <ul className="flex items-center gap-1 sm:gap-4 text-sm sm:text-base font-medium">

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
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 sm:px-4 py-2 rounded-lg transition-all duration-300 ${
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