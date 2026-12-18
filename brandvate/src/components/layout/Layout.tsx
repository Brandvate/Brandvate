import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { site } from '../../data/site'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppIcon from '../common/WhatsAppIcon'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="bg-bg font-sans text-fg" style={{ overflowX: 'clip' }}>
      <Navbar />
      <main className={pathname === '/' ? '' : 'pt-20 md:pt-24'}>
        <Outlet />
      </main>
      <Footer />
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi BrandVate, I would like a free growth audit.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-alt px-4 py-3 text-sm font-semibold text-alt-fg shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon size={18} />
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
