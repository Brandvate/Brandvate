import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import CrystalNav from './CrystalNav'

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 px-3 py-3 md:h-20 md:grid-cols-[1fr_auto_1fr] md:gap-x-0 md:px-10 md:py-0">
        <Link to="/" className="text-2xl max-md:text-[clamp(11px,3.4vw,20px)] font-black uppercase tracking-tight text-fg">
          {site.name}
        </Link>
        <div className="min-w-0 md:col-start-2 md:row-start-1">
          <CrystalNav />
        </div>
      </div>
    </header>
  )
}
