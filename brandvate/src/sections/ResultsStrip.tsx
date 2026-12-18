import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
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
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = !!useReducedMotion()

  return (
    <div ref={ref} aria-label="Client achievements" className="mx-auto mt-16 max-w-6xl sm:mt-20">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {heroResults.map(({ value, label }, i) => (
          <div key={label} className="glass-pill flex flex-col items-center justify-center rounded-2xl px-3 pb-4 pt-3 text-center">
            <span className="font-sans text-lg font-bold tracking-tight text-metric sm:text-xl">
              <CountUp value={value} play={inView} delay={i * 0.12} reduce={reduce} />
            </span>
            <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-white/80">{label}</span>

            {/* accent bar reveals left to right, staggered with the counters */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
              style={{ background: 'linear-gradient(90deg, #34d399, #5eead4, #22d3ee)' }}
              initial={{ scaleX: reduce ? 1 : 0 }}
              animate={{ scaleX: inView || reduce ? 1 : 0 }}
              transition={{ duration: 1.1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
