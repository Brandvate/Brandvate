import type { ReactNode } from 'react'
import FadeIn from '../motion/FadeIn'

interface SectionHeadingProps {
  children: ReactNode
  className?: string
}

export default function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <FadeIn
      as="h2"
      y={40}
      className={`text-center text-3xl font-semibold leading-tight tracking-tight text-[#008080] sm:text-4xl lg:text-5xl ${className}`}
    >
      {children}
    </FadeIn>
  )
}
