
'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Nav = ({logo}) => {
  const pathname = usePathname()

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 border-b border-slate-700 shadow-lg">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        {logo}
        
        {/* Navigation Links */}
        <ul className="flex items-center gap-1 sm:gap-4 text-sm sm:text-base font-medium">

          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== '/' &&
                pathname.startsWith(`${link.href}/`))

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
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

        {/* Explore Button */}
        {/* <Link
          href="/blog"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
        >
          Explore Blogs
          <span aria-hidden="true">→</span>
        </Link> */}

      </div>
    </nav>
  )
}

export default Nav
