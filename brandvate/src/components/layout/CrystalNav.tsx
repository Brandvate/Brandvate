import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/site'
import styles from '../../css/CrystalNav.module.css'

const tabOf = (pathname: string) =>
  navLinks.findIndex(({ to }) => (to === '/' ? pathname === '/' : pathname.startsWith(to)))

export default function CrystalNav() {
  const active = Math.max(tabOf(useLocation().pathname), 0)
  const nav = useRef<HTMLElement>(null)
  const ripple = useRef<HTMLDivElement>(null)
  const activeRef = useRef(active)
  const count = navLinks.length

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Park the prism light under a tab (and optionally fire the ripple there).
  const moveLight = (index: number, withRipple: boolean) => {
    nav.current?.style.setProperty('--hover-position', `${((index + 0.5) / count) * 100}%`)
    if (!withRipple || reduced() || !ripple.current) return
    ripple.current.classList.remove(styles.animate)
    void ripple.current.offsetWidth // restart the animation
    ripple.current.classList.add(styles.animate)
  }

  // Route changed (click, back button, logo link): follow it.
  useEffect(() => {
    activeRef.current = active
    moveLight(active, true)
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = nav.current!
    const rect = el.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    el.style.setProperty('--mouse-x', `${x * 100}%`)
    el.style.setProperty('--mouse-y', `${y * 100}%`)
    el.style.setProperty('--prism-angle', `${80 + x * 100}deg`)
    if (reduced() || e.pointerType === 'touch') return
    el.style.transform = `rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-2px)`
  }

  const reset = () => {
    const el = nav.current!
    el.style.transform = ''
    el.style.setProperty('--mouse-x', '30%')
    el.style.setProperty('--mouse-y', '20%')
    el.style.setProperty('--prism-angle', '110deg')
    moveLight(activeRef.current, false)
  }

  const segment = 100 / count

  return (
    <div className={styles.wrap}>
      <nav
        ref={nav}
        className={styles.glassNav}
        aria-label="Main"
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
      >
        {navLinks.map(({ label, to }, i) => (
          <Link
            key={to}
            to={to}
            className={`${styles.navLink} ${i === active ? styles.active : ''}`}
            aria-current={i === active ? 'page' : undefined}
            onPointerEnter={() => moveLight(i, true)}
            onFocus={() => moveLight(i, true)}
          >
            {label}
          </Link>
        ))}

        <div className={styles.optics} aria-hidden="true">
          <div className={styles.prism} />
          <div ref={ripple} className={styles.ripple} />
        </div>

        <div
          className={styles.indicator}
          aria-hidden="true"
          style={{ left: `${active * segment + 1}%`, width: `${segment - 2}%` }}
        />
      </nav>
    </div>
  )
}
