import { useEffect, useRef, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import styles from '../../css/GlassCta.module.css'

const clamp = (v: number) => Math.max(-1, Math.min(1, v))
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

interface GlassCtaProps {
  children: string
  to?: string // leave out to get a button
  onClick?: () => void // without it, a button submits its form
  compact?: boolean // no large empty space around the button
}

export default function GlassCta({ to, children, onClick: action, compact }: GlassCtaProps) {
  const stage = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  // spring state for the magnetic movement
  const m = useRef({ tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, scale: 1, sv: 0, active: false, pressed: false, running: false, prev: 0, raf: 0 })

  const playEffect = () => {
    const el = button.current!
    if (reduced()) return
    el.classList.remove(styles.play)
    void el.offsetWidth // restart the animation
    el.classList.add(styles.play)
  }

  const animate = (time: number) => {
    const s = m.current
    const el = button.current
    if (!el) return
    const dt = s.prev ? Math.min((time - s.prev) / 16.67, 2) : 1
    s.prev = time

    s.vx += (s.tx - s.x) * 0.105 * dt
    s.vy += (s.ty - s.y) * 0.105 * dt
    s.vx *= Math.pow(0.74, dt)
    s.vy *= Math.pow(0.74, dt)
    s.x += s.vx * dt
    s.y += s.vy * dt

    const targetScale = s.pressed ? 0.95 : s.active ? 1.025 : 1
    s.sv += (targetScale - s.scale) * 0.13 * dt
    s.sv *= Math.pow(0.73, dt)
    s.scale += s.sv * dt

    el.style.transform = `translate3d(${s.x * 12}px, ${s.y * 7}px, 0) rotateX(${-s.y * 11}deg) rotateY(${s.x * 11}deg) scale(${s.scale})`
    el.style.setProperty('--x', `${28 + s.x * 26}%`)
    el.style.setProperty('--b', `${72 - s.x * 26}%`)
    el.style.setProperty('--angle', `${120 + s.x * 55 + s.y * 28}deg`)

    const moving = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) + Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(targetScale - s.scale) + Math.abs(s.sv)
    if (moving > 0.0005) {
      s.raf = requestAnimationFrame(animate)
    } else {
      s.running = false
      s.prev = 0
    }
  }

  const start = () => {
    const s = m.current
    if (!s.running && !reduced()) {
      s.running = true
      s.raf = requestAnimationFrame(animate)
    }
  }

  useEffect(() => () => cancelAnimationFrame(m.current.raf), [])

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch' || reduced()) return
    const r = stage.current!.getBoundingClientRect()
    const el = button.current!
    m.current.tx = clamp((e.clientX - r.left - r.width / 2) / (el.offsetWidth / 2))
    m.current.ty = clamp((e.clientY - r.top - r.height / 2) / (el.offsetHeight / 2))
    m.current.active = true
    start()
  }

  const onLeave = () => {
    Object.assign(m.current, { tx: 0, ty: 0, active: false, pressed: false })
    start()
  }

  const release = () => {
    m.current.pressed = false
    start()
  }

  const onClick = (e: MouseEvent<HTMLElement>) => {
    action?.()
    if (reduced()) return
    const el = button.current!
    if ((e.nativeEvent as globalThis.PointerEvent).pointerType === 'touch' || e.detail === 0) playEffect()
    const ripple = document.createElement('span')
    ripple.className = styles.ripple
    ripple.style.left = `${e.detail ? e.nativeEvent.offsetX : el.clientWidth / 2}px`
    ripple.style.top = `${e.detail ? e.nativeEvent.offsetY : el.clientHeight / 2}px`
    el.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
  }

  const content = (
    <>
        <span className={styles.sweep} />
        <span className={styles.text} aria-hidden="true">
          {[...children].map((letter, i) => (
            <span key={i} className={styles.letter} style={{ '--i': i } as CSSProperties}>{letter}</span>
          ))}
        </span>
        <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 19 19 5M5 5H19V19" />
        </svg>
    </>
  )

  const props = {
    ref: button,
    className: styles.cta,
    'aria-label': children,
    onClick,
    onPointerEnter: playEffect,
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(':focus-visible')) playEffect()
    },
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      m.current.pressed = true
      e.currentTarget.setPointerCapture(e.pointerId)
      start()
    },
    onPointerUp: release,
    onPointerCancel: release,
    onLostPointerCapture: release,
  }

  return (
    <div ref={stage} className={compact ? `${styles.stage} ${styles.compact}` : styles.stage} onPointerMove={onMove} onPointerLeave={onLeave}>
      {to ? (
        <Link to={to} {...props}>
          {content}
        </Link>
      ) : (
        <button type={action ? 'button' : 'submit'} {...props}>
          {content}
        </button>
      )}
    </div>
  )
}
