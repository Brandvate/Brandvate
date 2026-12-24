import { useEffect, useRef } from 'react'

const COUNT = 1400
const TAU = Math.PI * 2
const TURN_SECONDS = 12 // one full rotation; lower = faster

type Vec = [number, number, number]

const CUBE_EDGES: [Vec, Vec][] = []
for (const a of [-1, 1])
  for (const b of [-1, 1])
    CUBE_EDGES.push([[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]])

const cubePoint = (): Vec => {
  const [p, q] = CUBE_EDGES[Math.floor(Math.random() * CUBE_EDGES.length)]
  const t = Math.random()
  return p.map((v, i) => (v + (q[i] - v) * t) * 0.58 + (Math.random() - 0.5) * 0.03) as Vec
}

const ringPoint = (): Vec => {
  const [cx, cy] = [[0, 0.34], [-0.33, -0.23], [0.33, -0.23]][Math.floor(Math.random() * 3)]
  const a = Math.random() * TAU
  const b = Math.random() * TAU
  const r = 0.45 + 0.09 * Math.cos(b)
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0.09 * Math.sin(b)]
}

export default function PackageParticles({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const points = Array.from({ length: COUNT }, () => ({
      p: index === 0 ? cubePoint() : ringPoint(),
      seed: Math.random(),
      size: 1 + Math.random() * 1.8,
    }))
    const mouse = { x: -999, y: -999 }
    let frame = 0

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    addEventListener('pointermove', onMove)

    const draw = (time: number) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const dpr = Math.min(devicePixelRatio, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      const t = reduced ? 0 : time / 1000
      const spin = reduced ? 0.6 : (t / TURN_SECONDS) * TAU
      const tilt = index === 0 ? 0.45 : 0.2
      const unit = Math.min(h, w) * 0.48

      for (const { p: [px, py, pz], seed, size } of points) {
        // spin around the vertical axis, then tilt towards the viewer
        const rx = px * Math.cos(spin) + pz * Math.sin(spin)
        const rz = pz * Math.cos(spin) - px * Math.sin(spin)
        const ry = py * Math.cos(tilt) - rz * Math.sin(tilt)
        const depth = py * Math.sin(tilt) + rz * Math.cos(tilt)
        const scale = 1 + depth * 0.12

        let x = w / 2 + rx * unit * scale
        let y = h / 2 - ry * unit * scale
        const dx = x - mouse.x
        const dy = y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 50 && d > 0) {
          x += (dx / d) * (50 - d) * 0.6
          y += (dy / d) * (50 - d) * 0.6
        }

        const glint = Math.abs(Math.sin(t * (0.3 + seed) + seed * TAU)) ** 12
        const s = size * scale
        ctx.globalAlpha = Math.max(0.15, Math.min(1, 0.55 + depth * 0.3 + glint))
        ctx.fillStyle = glint > 0.6 ? '#FFF1B8' : '#E5C158'

        // diamond-shaped shard, slowly rotating
        const c = Math.cos(seed * TAU + t * (seed - 0.5)) * s
        const n = Math.sin(seed * TAU + t * (seed - 0.5)) * s
        ctx.beginPath()
        ctx.moveTo(x + c * 1.4, y + n * 1.4)
        ctx.lineTo(x - n, y + c)
        ctx.lineTo(x - c * 1.4, y - n * 1.4)
        ctx.lineTo(x + n, y - c)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', onMove)
    }
  }, [index])

  return <canvas ref={ref} aria-hidden="true" className="h-[clamp(80px,19svh,210px)] w-[clamp(100px,24svh,260px)]" />
}
