import { useEffect, useRef } from 'react'
import FadeIn from '../motion/FadeIn'
import { teal } from '../motion/WordReveal'

const stages = [
  { title: 'Create Your Identity', services: ['Logo Design', 'Branding', 'Visual Identity'] },
  { title: 'Build Your Presence', services: ['Website Design', 'Development', 'E-commerce'] },
  { title: 'Get Discovered', services: ['Basic SEO', 'Advanced SEO', 'Technical SEO'] },
  { title: 'Reach Your Audience', services: ['Social Media Management', 'Posts', 'Reels', 'Campaigns'] },
  { title: 'Accelerate Your Growth', services: ['Meta Ads', 'Lead Generation', 'Remarketing', 'Analytics'] },
]

// SPEED: higher is faster. K: size of the ghost.
const SPEED = 3
const K = 0.7
const STEP = 2.3 // time spent on each card
const JUMP = 0.8
const END = stages.length * STEP + 0.6 // plays once and stops here
let played = false // stays true until the page is refreshed
const SIZE = 130 // ghost canvas, px

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3)
const bump = (d: number) => Math.exp(-((d / 0.1) ** 2))

/** The glass ghost in teal. (65, 105) is where it sits. */
function drawGhost(c: CanvasRenderingContext2D, t: number, happy: boolean, squash: number, look: number) {
  c.clearRect(0, 0, SIZE, SIZE)
  c.save()
  c.translate(65, 105)
  c.scale(1 + squash, 1 - squash)

  const body = new Path2D()
  body.moveTo(-32, -38)
  body.arc(0, -38, 32, Math.PI, Math.PI * 2)
  body.lineTo(33, -8)
  for (let i = 0; i <= 48; i++) {
    const u = i / 48
    const s = Math.sin(u * Math.PI * 4 + t * 3)
    body.lineTo(33 - u * 66, -8 + (s > 0 ? 6 * s ** 0.7 : s * 2))
  }
  body.closePath()

  const fill = c.createLinearGradient(-30, -70, 30, 0)
  fill.addColorStop(0, '#0d7c7c')
  fill.addColorStop(0.55, '#032a2a')
  fill.addColorStop(1, '#064b4b')
  c.shadowColor = '#00b3b3'
  c.shadowBlur = 24
  c.fillStyle = fill
  c.fill(body)
  c.shadowBlur = 8
  c.strokeStyle = 'rgba(150,255,250,.75)'
  c.lineWidth = 1.5
  c.stroke(body)

  // white shine on the dome
  c.strokeStyle = 'rgba(255,255,255,.6)'
  c.lineCap = 'round'
  c.lineWidth = 2
  c.beginPath()
  c.arc(-1, -39, 24, Math.PI * 1.12, Math.PI * 1.36)
  c.stroke()

  // eyes: ^ ^ when happy, otherwise pills that blink
  c.fillStyle = c.strokeStyle = '#f4ffff'
  c.shadowColor = '#d2ffff'
  const open = t % 3.3 < 0.12 ? 0.15 : 1
  for (const x of [-11, 11]) {
    c.beginPath()
    if (happy) {
      c.lineWidth = 3.5
      c.moveTo(x - 5 + look, -40)
      c.quadraticCurveTo(x + look, -50, x + 5 + look, -40)
      c.stroke()
    } else {
      c.ellipse(x + look, -43, 3.6, 7 * open, 0, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.restore()
}

export default function JourneyGhost() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const lines = useRef<(SVGPathElement | null)[]>([])

  useEffect(() => {
    const root = box.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!root || !cv || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = cv.height = SIZE * K * dpr
    ctx.scale(K * dpr, K * dpr)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const render = (t: number) => {
      const els = cards.current as HTMLDivElement[]
      // the ghost sits near the outer corner of each card
      const seats = els.map((el, i) => ({
        x: el.offsetLeft + el.offsetWidth * (i % 2 ? 0.82 : 0.18),
        y: el.offsetTop + 6,
      }))
      const i = Math.min(stages.length - 1, Math.floor(t / STEP))
      const local = t - i * STEP
      const from = i ? seats[i - 1] : { x: seats[0].x, y: -90 }
      const e = clamp(local / JUMP)
      const x = from.x + (seats[i].x - from.x) * e
      const y = from.y + (seats[i].y - from.y) * e - (i ? 70 * 4 * e * (1 - e) : 0)
      const squash = e < 1 ? -0.08 * Math.sin(e * Math.PI) : 0.22 * bump(local - JUMP - 0.05) + 0.1 * bump(local - 1.25)
      cv.style.transform = `translate(${x - 65 * K}px, ${y - 105 * K}px)`
      drawGhost(ctx, t, local > 1.15 && local < 1.9, squash, e < 1 ? Math.sign(seats[i].x - from.x) * 3 : 0)

      els.forEach((el, n) => {
        const since = t - n * STEP - JUMP // seconds since the ghost landed here
        const k = ease((since + 0.5) / 0.6)
        el.style.opacity = String(k)
        el.style.transform = `translateY(${(1 - k) * 14 + bump(since - 0.05) * 5}px)`
        el.style.boxShadow = `inset 0 1px 0 rgba(180,255,250,.25), 0 0 ${18 + 40 * bump(since - 0.1)}px rgba(0,128,128,${since > 0 ? 0.45 : 0.15})`
        el.querySelectorAll('li').forEach((li, j) => {
          const on = ease((since - 0.3 - j * 0.18) / 0.35)
          li.style.opacity = String(0.2 + 0.8 * on)
          li.style.borderColor = `rgba(0,200,200,${0.15 + 0.5 * on})`
        })
      })

      lines.current.forEach((path, n) => {
        if (!path) return
        const a = els[n]
        const b = els[n + 1]
        const wide = a.offsetWidth < root.offsetWidth * 0.6
        const right = n % 2 === 0 // next card is on the right
        const ax = wide ? a.offsetLeft + (right ? a.offsetWidth : 0) : a.offsetLeft + a.offsetWidth / 2
        const ay = a.offsetTop + (wide ? a.offsetHeight / 2 : a.offsetHeight)
        const bx = b.offsetLeft + b.offsetWidth / 2
        path.setAttribute('d', wide ? `M${ax} ${ay} Q${bx} ${ay} ${bx} ${b.offsetTop}` : `M${ax} ${ay} L${bx} ${b.offsetTop}`)
        const length = path.getTotalLength()
        path.style.strokeDasharray = String(length)
        path.style.strokeDashoffset = String(length * (1 - ease((t - n * STEP - 1.6) / 0.6)))
      })
    }

    let raf = 0
    let start: number | null = null
    const tick = (now: number) => {
      start ??= now
      const t = Math.min(END, ((now - start) / 1000) * SPEED)
      render(t)
      if (t < END) raf = requestAnimationFrame(tick)
      else played = true
    }
    // starts the first time the section is on screen
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      if (played || reduced) render(END)
      else raf = requestAnimationFrame(tick)
    }, { threshold: 0.15 })
    seen.observe(root)
    // keeps the finished picture in place if the window is resized
    const resized = new ResizeObserver(() => {
      if (played || reduced) render(END)
    })
    resized.observe(root)
    return () => {
      seen.disconnect()
      resized.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="relative overflow-hidden bg-black px-6 py-12 md:px-10 md:py-16">
      {/* teal dot matrix, lit from above */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#00808099_1px,transparent_1.5px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl">
        <FadeIn>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-[#008080]">Your journey with us</p>
          <h2 className="mt-4 font-sans text-3xl font-semibold leading-[1.05] tracking-tight text-white md:text-4xl">
            From an idea to an <span className={teal}>established brand.</span>
          </h2>
        </FadeIn>

        <div ref={box} className="relative mx-auto mt-14 flex max-w-2xl flex-col">
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
            {stages.slice(1).map((s, i) => (
              <path key={s.title} ref={(el) => { lines.current[i] = el }} stroke="#19b5b5" strokeWidth="1.6" style={{ filter: 'drop-shadow(0 0 5px #008080)' }} />
            ))}
          </svg>
          <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute left-0 top-0" style={{ width: SIZE * K, height: SIZE * K }} />
          {stages.map((stage, i) => (
            <div
              key={stage.title}
              ref={(el) => { cards.current[i] = el }}
              className={`relative z-10 w-[48%] rounded-2xl border border-[#008080]/50 bg-gradient-to-b from-[#008080]/20 to-black/70 px-4 max-md:px-2 py-3 opacity-0 backdrop-blur-xl md:w-[48%] ${
                i % 2 ? 'self-end' : 'self-start'
              } ${i ? '-mt-3' : ''}`}
            >
              <span className="font-sans text-xs font-semibold tracking-widest text-[#19b5b5]">0{i + 1}</span>
              <h3 className="font-sans text-base max-md:text-xs font-semibold text-white">{stage.title}</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {stage.services.map((service) => (
                  <li key={service} className="rounded-full border px-2.5 max-md:px-1.5 py-0.5 font-sans text-xs max-md:text-[9px] text-white">{service}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
