import { Link } from 'react-router-dom'
import { navLinks, site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="bg-bg px-6 max-md:px-3 pb-36 pt-10 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-row items-center justify-between gap-6 max-md:gap-2 text-fg">
        <Link to="/" className="text-2xl max-md:text-sm font-black uppercase tracking-tight">
          {site.name}
        </Link>
        <nav className="flex flex-wrap justify-center gap-6 max-md:gap-2 max-md:text-[9px] text-sm uppercase tracking-wider">
          {navLinks.map(({ label, to }) => (
            <Link key={to} to={to} className="opacity-60 transition-opacity hover:opacity-100">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-center text-sm max-md:max-w-[28%] max-md:text-[9px] opacity-60">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
