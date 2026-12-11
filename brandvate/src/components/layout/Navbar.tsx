import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import CrystalNav from './CrystalNav'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-bg/80 backdrop-blur-md">
      <div className="grid grid-cols-2 items-center gap-y-3 px-6 py-3 md:h-20 md:grid-cols-[1fr_auto_1fr] md:gap-y-0 md:px-10 md:py-0">
        <Link to="/" className="text-2xl font-black uppercase tracking-tight text-fg">
          {site.name}
        </Link>
        <div className="justify-self-end md:col-start-3 md:row-start-1">
          <ThemeToggle />
        </div>
        <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
          <CrystalNav />
        </div>
      </div>
    </header>
  )
}
