import { Link } from 'react-router-dom'
import { navLinks, site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-fg/10 bg-bg px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-fg md:flex-row">
        <Link to="/" className="text-2xl font-black uppercase tracking-tight">
          {site.name}
        </Link>
        <nav className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-wider">
          {navLinks.map(({ label, to }) => (
            <Link key={to} to={to} className="opacity-60 transition-opacity hover:opacity-100">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-sm opacity-60">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
