import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../../data/site'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppIcon from '../common/WhatsAppIcon'

export default function Layout() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="bg-bg font-sans text-fg" style={{ overflowX: 'clip' }}>
      <Navbar />
      <main className={pathname === '/' ? '' : 'pt-20 md:pt-24'}>
        <motion.div
          key={pathname}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi BrandVate, I would like a free growth audit.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="!fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 glass-pill rounded-full px-4 py-3 text-sm font-semibold transition-transform hover:scale-105"
      >
        <WhatsAppIcon size={18} />
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
