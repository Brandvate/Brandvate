import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

export const accent = 'text-accent'

interface WordProps {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  highlight: boolean
}

function Word({ word, progress, range, highlight }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${highlight ? accent : ''}`}>
      {word}
    </motion.span>
  )
}

/** Text that lights up word by word as it scrolls into view. `highlight` words are accent. */
export default function WordReveal({ text, highlight = [], className = '' }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          highlight={highlight.includes(word.replace(/[^\w']/g, '').toLowerCase())}
        />
      ))}
    </p>
  )
}
