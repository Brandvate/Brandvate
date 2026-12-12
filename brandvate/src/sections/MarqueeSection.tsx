import { useEffect, useRef, useState } from 'react'
import { rowOneWords, rowTwoWords } from '../data/marquee'

interface MarqueeRowProps {
  words: string[]
  x: number
  className?: string
}

function MarqueeRow({ words, x, className = '' }: MarqueeRowProps) {
  return (
    <div
      className={`flex w-max gap-10 whitespace-nowrap font-black uppercase leading-none [font-size:clamp(3rem,9vw,8rem)] ${className}`}
      style={{ transform: `translateX(${x}px)`, willChange: 'transform' }}
    >
      {[...words, ...words, ...words].map((word, i) => (
        <span key={i}>
          {word} <span className="opacity-30">•</span>
        </span>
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
    <section ref={ref} className="flex flex-col gap-6 overflow-hidden bg-bg pb-10 pt-24 sm:pt-32 md:pt-40">
      <MarqueeRow words={rowOneWords} x={offset - 3000} className="text-fg" />
      <MarqueeRow words={rowTwoWords} x={-offset} className="text-[#FF2E51]" />
    </section>
  )
}
