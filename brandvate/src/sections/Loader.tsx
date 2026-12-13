import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const fill = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = { value: 0 }
    const tl = gsap.timeline()
    tl.to(count, {
      value: 100,
      duration: reduced ? 0.3 : 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        label.current!.textContent = String(Math.round(count.value))
        fill.current!.style.transform = `scaleY(${count.value / 100})`
      },
    })
      .call(onDone)
      .to(root.current, { autoAlpha: 0, duration: 0.8 })
    return () => void tl.kill()
  }, [onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[60] flex items-center justify-center gap-6 bg-black text-white">
      <div className="relative h-32 w-[3px] overflow-hidden rounded-full bg-white/10">
        <div ref={fill} className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-[#4B3FD1] to-[#7C6CF0]" />
      </div>
      <p className="w-40 font-sans text-7xl font-extrabold tabular-nums">
        <span ref={label}>0</span>
        <span className="text-3xl text-[#7C6CF0]">%</span>
      </p>
    </div>
  )
}
