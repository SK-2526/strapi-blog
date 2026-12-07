import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import Nav from './components/Nav'
import Logo from './components/Logo'
import Services from './pages/Services'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))

export default function App() {

  return (
    <div className="min-h-screen flex flex-col antialiased bg-slate-900 text-slate-100">

      <Nav logo={<Logo />} />

      <Suspense fallback={<p className="p-6">Loading page...</p>}>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/blog" element={<Blog />} />

          <Route
            path="/blogpost/:slug"
            element={<BlogPost />}
          />

          <Route
            path="*"
            element={<p className="p-6">404 - Page not found</p>}
          />

          <Route path='/services' element={<Services />} />

        </Routes>

      </Suspense>

    </div>
  )
}