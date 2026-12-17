import type { ReactNode } from 'react'

export default function BigNumber({ children }: { children: ReactNode }) {
  return <span className="font-black text-3xl leading-none md:text-4xl">{children}</span>
}
