
import Link from 'next/link'

export default async function Home() {

  const data = await fetch(
    'http://localhost:1337/api/home?populate=*',
    { cache: 'no-store' }
  )

  if (!data.ok) throw new Error('Failed to fetch home page')

  const response = await data.json()
  const home = response.data
  
  return (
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
  
           <Link href='/blog' className='bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-all'>
           Explore Blogs
           </Link>  

            <Link
              href="/about"
              className="border border-slate-600 text-slate-200 px-6 py-3 rounded-xl hover:bg-slate-800 transition-all"
            >
              About Us
            </Link>

          </div>
        </div>

        {/* Hero Image */}
        {home.heroImage.url && (
          <img src={`http://localhost:1337${home.heroImage.url}`}
          className="w-full h-96 md:h-96 lg:h-[499px] object-cover rounded-xl"
          alt={`home.title`}
          />
        )}

      </section>
    </div>
  )
}
