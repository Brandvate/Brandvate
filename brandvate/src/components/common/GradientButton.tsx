import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const className =
  'inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base'

const style: CSSProperties = {
  background: '#008080',
  boxShadow: '0 4px 12px rgba(0, 128, 128, 0.35)',
  outline: '2px solid white',
  outlineOffset: '-3px',
}

interface GradientButtonProps {
  children: ReactNode
  to?: string
}

export default function GradientButton({ children, to }: GradientButtonProps) {
  return to ? (
    <Link to={to} className={className} style={style}>
      {children}
    </Link>
  ) : (
    <button type="submit" className={className} style={style}>
      {children}
    </button>
  )
}
