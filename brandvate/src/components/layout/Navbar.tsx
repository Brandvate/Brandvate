import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import FlowNav from './FlowNav'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-bg/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 md:h-20 md:px-10">
          <Link to="/" className="text-2xl font-black uppercase tracking-tight text-fg">
            {site.name}
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <FlowNav />
    </>
  )
}
