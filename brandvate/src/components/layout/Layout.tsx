import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { site } from '../../data/site'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="bg-bg font-sans text-fg" style={{ overflowX: 'clip' }}>
      <Navbar />
      <main className={pathname === '/' ? '' : 'pt-16 md:pt-20'}>
        <Outlet />
      </main>
      <Footer />
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi BrandVate, I would like a free growth audit.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-40 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-black"
      >
        WhatsApp
      </a>
    </div>
  )
}
