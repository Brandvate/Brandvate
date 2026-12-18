import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/site'
import styles from '../../css/CrystalNav.module.css'

const tabOf = (pathname: string) =>
  navLinks.findIndex(({ to }) => (to === '/' ? pathname === '/' : pathname.startsWith(to)))

export default function CrystalNav() {
  const active = Math.max(tabOf(useLocation().pathname), 0)
  const nav = useRef<HTMLElement>(null)
  const count = navLinks.length

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = nav.current!
    const rect = el.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    if (reduced() || e.pointerType === 'touch') return
        el.style.setProperty('--sx', String((x - 0.5) * 2))
    el.style.transform = `rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-2px)`
  }

  const reset = () => {
    const el = nav.current!
    el.style.transform = ''
        el.style.setProperty('--sx', '0')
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
          >
            {label}
          </Link>
        ))}

        <div
          className={styles.indicator}
          aria-hidden="true"
          style={{ left: `${active * segment + 1}%`, width: `${segment - 2}%` }}
        />
      </nav>
    </div>
  )
}
