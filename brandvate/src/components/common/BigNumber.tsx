import type { ReactNode } from 'react'

export default function BigNumber({ children }: { children: ReactNode }) {
  return <span className="font-black leading-none [font-size:clamp(3rem,10vw,140px)]">{children}</span>
}
