import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import ThemeToggle from './ThemeToggle'

const links = navLinks.map(({ label, to }) => (
  <NavLink
    key={to}
    to={to}
    end
    className={({ isActive }) =>
      `font-medium uppercase tracking-wider text-fg transition-opacity duration-200 ${
        isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
      }`
    }
  >
    {label}
  </NavLink>
))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-fg/10 bg-bg/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6 md:h-20 md:px-10">
        <Link to="/" className="text-2xl font-black uppercase tracking-tight text-fg">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-8 text-base lg:flex xl:text-lg">{links}</nav>
        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button className="text-fg lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {open && <nav className="flex flex-col gap-5 px-6 pb-6 text-xl lg:hidden">{links}</nav>}
    </header>
  )
}
