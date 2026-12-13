import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

/** Iridescent gradient text (violet, cyan, peach, pink). */
export const prism = 'bg-[linear-gradient(100deg,#b379ff,#71efff,#ffbf6b,#ff74ab)] bg-clip-text text-transparent'

interface WordProps {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  highlight: boolean
}

function Word({ word, progress, range, highlight }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${highlight ? prism : ''}`}>
      {word}
    </motion.span>
  )
}

/** Text that lights up word by word as it scrolls into view. `highlight` words get the iridescent gradient. */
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
