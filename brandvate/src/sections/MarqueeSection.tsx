import { useEffect, useRef, useState } from 'react'
import { rowOneImages, rowTwoImages } from '../data/marquee'

const TILE_STEP = 432

interface MarqueeRowProps {
  images: string[]
  x: number
  marginLeft?: number
}

function MarqueeRow({ images, x, marginLeft = 0 }: MarqueeRowProps) {
  return (
    <div
      className="flex w-max gap-3"
      style={{ transform: `translateX(${x}px)`, marginLeft, willChange: 'transform' }}
    >
      {[...images, ...images, ...images].map((src, i) => (
        <img key={i} src={src} alt="" loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return
      const sectionTop = ref.current.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={ref} className="flex flex-col gap-3 overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <MarqueeRow images={rowOneImages} x={offset - 200} marginLeft={-rowOneImages.length * TILE_STEP} />
      <MarqueeRow images={rowTwoImages} x={-(offset - 200)} />
    </section>
  )
}
