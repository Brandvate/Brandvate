import { useRef, type ReactNode } from 'react'
import styles from '../../css/CrystalCard.module.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Dark crystal glass card: magnetic tilt, chromatic reflections and a shifting spectral border. */
export default function CrystalCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const card = useRef<HTMLDivElement>(null)

  const onMove = (e: React.PointerEvent) => {
    if (reduced() || e.pointerType === 'touch') return
    const el = card.current!
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-3px)`
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--angle', `${100 + x * 80}deg`)
  }

  const onLeave = () => {
    const el = card.current!
    el.style.transform = ''
    el.style.setProperty('--mx', '30%')
    el.style.setProperty('--my', '20%')
    el.style.setProperty('--angle', '120deg')
  }

  return (
    <div ref={card} className={`${styles.card} ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  )
}
