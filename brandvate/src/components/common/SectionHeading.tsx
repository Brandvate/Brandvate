import type { ReactNode } from 'react'
import FadeIn from '../motion/FadeIn'

interface SectionHeadingProps {
  children: ReactNode
  className?: string
}

export default function SectionHeading({ children, className = 'hero-heading' }: SectionHeadingProps) {
  return (
    <FadeIn
      as="h2"
      y={40}
      className={`text-center font-black uppercase leading-none tracking-tight [font-size:clamp(3rem,12vw,160px)] ${className}`}
    >
      {children}
    </FadeIn>
  )
}
