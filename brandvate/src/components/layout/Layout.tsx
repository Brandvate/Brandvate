import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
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
      {pathname !== '/' && <Footer />}
    </div>
  )
}
