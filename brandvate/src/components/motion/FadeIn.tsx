import { useMemo, type ElementType, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface FadeInProps {
  children: ReactNode
  as?: ElementType
  delay?: number
  y?: number
  className?: string
}

export default function FadeIn({
  children,
  as = 'div',
  delay = 0,
  y = 30,
  className,
}: FadeInProps) {
  const Component = useMemo(() => motion.create(as as 'div'), [as])
  const reduce = useReducedMotion()

  return (
    <Component
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </Component>
  )
}
