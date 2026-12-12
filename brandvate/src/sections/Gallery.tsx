import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '../css/Gallery.css'

const COUNT = 16
const phases = [
  { next: 'Explore', hint: 'Scroll to zoom' },
  { next: 'View more', hint: 'Scroll to browse' },
  { next: 'Restart', hint: 'Back to start' },
]
const wallOrder = [8, 12, 3, 6, 1, 15, 14, 0, 9, 5, 11, 2, 7, 10, 4, 13]
const discOrder = [0, 14, 6, 10, 2, 7, 4, 15, 8, 1, 9, 13, 5, 11, 12, 3]

const paint = (i: number): CSSProperties => ({ backgroundPosition: `${((i % 4) * 100) / 3}% ${(Math.floor(i / 4) * 100) / 3}%` })
const clamp = (x: number) => Math.max(0, Math.min(1, x))

export default function Gallery() {
  const stage = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)
  const [phase, setPhase] = useState(0)

  const jump = (x: number) =>
    scrollTo({ top: x * (scroller.current!.offsetHeight - innerHeight), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  const step = (d: number) => setSelected((s) => (s + d + COUNT) % COUNT)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const $ = (selector: string) => stage.current!.querySelector<HTMLElement>(selector)!
    const [intro, light, person, shade, wall, track] = ['.intro', '.light', '.person', '.shade', '.wall', '.track'].map($)
    const disc = $('.disc') as HTMLCanvasElement
    const columns = [...wall.children] as HTMLElement[]
    const range = () => scroller.current!.offsetHeight - innerHeight

    // Project images along three circular arcs.
    const ctx = disc.getContext('2d')!
    const art = new Image()
    art.onload = () => {
      const w = art.width / 4
      const h = art.height / 4
      ctx.translate(1200, 1200)
      for (let row = 0; row < 3; row++) {
        const count = [12, 11, 10][row]
        const turn = (Math.PI * 2) / count
        for (let j = 0; j < count; j++) {
          const id = discOrder[(j + row * 5) % COUNT]
          const radius = [1160, 970, 803][row] - 30 * Math.cos(j * 4 + row)
          const n = 240
          const a = (turn * 0.92) / n
          ctx.save()
          ctx.rotate(j * turn + row * 0.23)
          for (let i = 0; i < n; i++) {
            ctx.drawImage(art, (id % 4 + i / n) * w, Math.floor(id / 4) * h, w / n + 1, h, 0, -radius, radius * a + 1, [180, 165, 136][row])
            ctx.rotate(a)
          }
          ctx.restore()
        }
      }
    }
    art.src = '/gallery/art.webp'

    let p = clamp(scrollY / range())
    let frame = 0
    const ease = (a: number, b: number) => {
      const t = clamp((p - a) / (b - a))
      return t * t * (3 - 2 * t)
    }
    const draw = () => {
      const target = clamp(scrollY / range())
      p += reduced ? target - p : (target - p) * 0.145
      if (Math.abs(target - p) < 0.0001) p = target
      else frame = requestAnimationFrame(draw)

      const fade = ease(0.015, 0.105)
      const zoom = ease(0.18, 0.44)
      const tilt = ease(0.4, 0.59)
      const pan = clamp((p - 0.6) / 0.4)
      const sit = ease(0.12, 0.58)

      intro.style.opacity = String(1 - fade)
      disc.style.transform = `translate(-50%, -50%) scale(${(1 + 0.11 * fade) * Math.pow(5, zoom)}) rotate(${-6 + zoom * 10}deg)`
      disc.style.opacity = String(1 - ease(0.36, 0.44))

      const start = Math.min(innerWidth, innerHeight) * 0.49
      const diameter = start + (Math.min(innerWidth * 0.86, innerHeight * 0.89) - start) * sit
      const feet = 50 + 34 * sit
      const size = 5 + 37 * sit
      light.style.width = `${diameter}px`
      light.style.height = `${diameter * (1 - 0.82 * sit)}px`
      light.style.top = `${feet}%`
      person.style.height = `${size}%`
      person.style.top = `${feet + size * 0.02}%`
      shade.style.top = `${feet}%`
      shade.style.width = `${size * 0.43}vh`
      person.style.opacity = shade.style.opacity = String(fade)

      wall.style.opacity = String(ease(0.32, 0.51))
      wall.style.transform = `translateY(${-48 * (1 - ease(0.32, 0.59))}%)`
      wall.toggleAttribute('inert', tilt < 0.9)
      const unit = innerWidth <= innerHeight ? 1.86 : 1
      columns.forEach((c, i) => {
        const angle = (i - 6.5 - pan * 7) * 0.32 * Math.min(1, (30 * innerHeight) / (22 * unit * innerWidth))
        c.style.transform = `translateY(-50%) translate3d(${Math.sin(angle) * 74 * unit}vw, 0, ${(1 - Math.cos(angle)) * 74 * unit}vw) rotateY(${-angle}rad)`
        c.style.visibility = Math.abs(angle) > 1 ? 'hidden' : 'visible'
      })
      track.style.transform = `scaleX(${p})`
      setPhase(p < 0.59 ? 0 : p < 0.96 ? 1 : 2)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      draw()
    }
    addEventListener('scroll', refresh)
    addEventListener('resize', refresh)
    draw()

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', refresh)
      removeEventListener('resize', refresh)
    }
  }, [])

  const next = () => jump([0.62, 1, 0][phase])

  return (
    <div className="gallery">
      <div ref={stage} className="stage">
        <div className="light" />
        <div className="wall">
          {Array.from({ length: 21 }, (_, c) => (
            <div key={c} className="column">
              {[0, 1, 2].map((j) => {
                const i = wallOrder[(3 * c + j + 1) % COUNT]
                return (
                  <button
                    key={j}
                    className="tile"
                    style={paint(i)}
                    aria-label={`Open concept ${i + 1}`}
                    onClick={() => {
                      setSelected(i)
                      dialog.current!.showModal()
                    }}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <canvas className="disc" width={2400} height={2400} />
        <div className="intro">
          <h1>
            The Gallery<span>16 WEB DESIGNS</span>
          </h1>
        </div>
        <div className="shade" />
        <img className="person" src="/gallery/person.webp" alt="" />
        <footer>
          <button className="pill" onClick={() => jump(0.76)}>Gallery</button>
          <button className="pill next" onClick={next}>{phases[phase].next}</button>
          <button className="pill hint" onClick={next}>{phases[phase].hint}</button>
        </footer>
        <div className="track" />
      </div>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => (e.key === 'ArrowLeft' ? step(-1) : e.key === 'ArrowRight' && step(1))}
      >
        <div className="tile" style={paint(selected)} />
        <section>
          <button className="pill" onClick={() => step(-1)}>←</button>
          <span>Concept {String(selected + 1).padStart(2, '0')} / {COUNT}</span>
          <button className="pill" onClick={() => step(1)}>→</button>
          <button className="pill" onClick={() => dialog.current!.close()}>Close ×</button>
        </section>
      </dialog>

      <div ref={scroller} style={{ height: '510vh' }} />
    </div>
  )
}
