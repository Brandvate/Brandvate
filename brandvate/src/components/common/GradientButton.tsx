import { Children, type ReactNode } from 'react'
import GlassCta from './GlassCta'

interface GradientButtonProps {
  children: ReactNode
  to?: string
  onClick?: () => void
}

export default function GradientButton({ children, to, onClick }: GradientButtonProps) {
  return (
    <GlassCta compact to={to} onClick={onClick}>
      {Children.toArray(children).join('')}
    </GlassCta>
  )
}
