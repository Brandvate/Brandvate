import { useRef, type ReactNode } from 'react'
import styles from '../../css/CrystalCard.module.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Dark crystal glass card: magnetic tilt, reflections and a teal border. */
export default function CrystalCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const card = useRef<HTMLDivElement>(null)

  const onMove = (e: React.PointerEvent) => {
    if (reduced() || e.pointerType === 'touch') return
    const el = card.current!
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-3px)`    
  }

  const onLeave = () => {
    const el = card.current!
    el.style.transform = ''  
  }

  return (
    <div ref={card} className={`crystal ${styles.card} ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  )
}
