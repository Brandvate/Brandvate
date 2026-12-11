import type { ReactNode } from 'react'

interface BigNumberProps {
  children: ReactNode
  className?: string
}

export default function BigNumber({ children, className = '' }: BigNumberProps) {
  return (
    <span className={`font-black leading-none [font-size:clamp(3rem,10vw,140px)] ${className}`}>{children}</span>
  )
}
