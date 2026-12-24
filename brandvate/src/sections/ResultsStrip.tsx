import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { heroResults } from '../data/site'

// '₹79' -> prefix '₹', end 79 | '155,000+' -> end 155000, grouped, suffix '+' | '4.9 ⭐' -> end 4.9, 1 decimal
const parse = (value: string) => {
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const [, prefix, num, suffix] = m
  return {
    prefix,
    suffix,
    end: parseFloat(num.replace(/,/g, '')),
    decimals: num.includes('.') ? num.split('.')[1].length : 0,
    grouped: num.includes(','),
  }
}

function CountUp({ value, play, delay, reduce }: { value: string; play: boolean; delay: number; reduce: boolean }) {
  const parts = parse(value)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!play || !parts || reduce) return
    const controls = animate(0, parts.end, { duration: 1.6, delay, ease: [0.22, 1, 0.36, 1], onUpdate: setN })
    return () => controls.stop()
  }, [play])

  if (!parts) return <>{value}</>
  const shown = reduce ? parts.end : n
  const text = shown.toLocaleString('en-US', {
    minimumFractionDigits: parts.decimals,
    maximumFractionDigits: parts.decimals,
    useGrouping: parts.grouped,
  })

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">
        {parts.prefix}
        {text}
        {parts.suffix}
      </span>
    </>
  )
}

export default function ResultsStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = !!useReducedMotion()

  return (
    <div ref={ref} aria-label="Client achievements" className="grid w-full grid-cols-4 gap-y-2 rounded-2xl bg-card py-[1.2svh] md:grid-cols-7 md:divide-x md:divide-fg/20 md:pr-36">
      {heroResults.map(({ value, label }, i) => (
        <div key={label} className="flex flex-col items-center px-2 text-center">
          <span className="font-sans text-lg font-bold tracking-tight text-accent sm:text-2xl">
            <CountUp value={value} play={inView} delay={i * 0.12} reduce={reduce} />
          </span>
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.08em] text-fg sm:text-[11px]">{label}</span>
        </div>
      ))}
    </div>
  )
}
