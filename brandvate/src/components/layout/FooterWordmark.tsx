import { useEffect, useRef, useState, type PointerEvent } from 'react'

const RADIUS = 240 // px: how far the cursor's influence reaches
const SQUEEZE_X = 0.55 // how much a letter narrows right under the cursor
const SQUEEZE_Y = 0.7 // how much a letter shrinks in height right under the cursor
const STAGGER_MS = 70 // delay between letters on entrance

type Props = { text: string; className?: string }

export default function FooterWordmark({ text, className = '' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return

    letterRefs.current.forEach((letter) => {
      if (!letter) return
      const box = letter.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width / 2)
      const dy = event.clientY - (box.top + box.height / 2)
      const closeness = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS)
      letter.style.transform = `scale(${1 - closeness * SQUEEZE_X}, ${1 - closeness * SQUEEZE_Y})`
    })
  }

  const handlePointerLeave = () => {
    letterRefs.current.forEach((letter) => {
      if (letter) letter.style.transform = ''
    })
  }

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`flex w-full select-none justify-between overflow-hidden font-sans font-black uppercase leading-[0.9] tracking-tighter text-[#2bb8b8] text-[length:clamp(3rem,14vw,22rem)] ${className}`}
    >
      {[...text].map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{
            transform: visible ? 'none' : 'translateY(110%)',
            transitionDelay: `${i * STAGGER_MS}ms`,
          }}
        >
          <span
            ref={(el) => {
              letterRefs.current[i] = el
            }}
            className="inline-block transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none"
          >
            {char}
          </span>
        </span>
      ))}
    </div>
  )
}
