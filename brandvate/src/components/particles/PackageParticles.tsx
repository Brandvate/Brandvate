import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2
const TURN_SECONDS = 12 // one full rotation; lower = faster

type Vec = [number, number, number]
type Line = [Vec, Vec]

/** A cube inside a cube, with the corners joined. */
function cubeLines(): Line[] {
  const corners: Vec[] = []
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) corners.push([x, y, z])
  const scaled = (v: Vec, s: number) => v.map((n) => n * s) as Vec
  const lines: Line[] = []
  corners.forEach((a, i) => {
    corners.slice(i + 1).forEach((b) => {
      if (a.filter((n, k) => n !== b[k]).length !== 1) return // edges only
      lines.push([scaled(a, 0.58), scaled(b, 0.58)], [scaled(a, 0.28), scaled(b, 0.28)])
    })
    lines.push([scaled(a, 0.58), scaled(a, 0.28)])
  })
  return lines
}

/** A rising line graph with depth: two copies of the line and axes, joined at each point. */
function graphLines(): Line[] {
  const lines: Line[] = []
  const add = (pts: [number, number][]) => {
    pts.forEach(([x, y], i) => {
      lines.push([[x, y, -0.16], [x, y, 0.16]])
      if (i === 0) return
      const [px, py] = pts[i - 1]
      for (const z of [-0.16, 0.16]) lines.push([[px, py, z], [x, y, z]])
    })
  }
  add([[-0.75, 0.75], [-0.75, -0.7], [0.8, -0.7]]) // axes
  add([[-0.62, -0.48], [-0.25, -0.05], [0.05, -0.25], [0.38, 0.3], [0.78, 0.72]])
  return lines
}

export default function PackageParticles({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const lines = index === 0 ? cubeLines() : graphLines()
    const tilt = index === 0 ? 0.45 : 0.25
    let frame = 0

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

      const spin = reduced ? 0.6 : (time / 1000 / TURN_SECONDS) * TAU
      const unit = Math.min(h, w) * 0.48

      const project = ([px, py, pz]: Vec): Vec => {
        const x = px * Math.cos(spin) + pz * Math.sin(spin)
        const z = pz * Math.cos(spin) - px * Math.sin(spin)
        const y = py * Math.cos(tilt) - z * Math.sin(tilt)
        const depth = py * Math.sin(tilt) + z * Math.cos(tilt)
        const scale = 1 + depth * 0.15
        return [w / 2 + x * unit * scale, h / 2 - y * unit * scale, depth]
      }

      lines
        .map(([a, b]) => [project(a), project(b)])
        .sort((m, n) => m[0][2] + m[1][2] - n[0][2] - n[1][2]) // back lines first
        .forEach(([a, b]) => {
          const near = Math.max(0, Math.min(1, (a[2] + b[2]) / 2 + 0.5))
          ctx.strokeStyle = `hsl(44 72% ${40 + near * 34}%)`
          ctx.globalAlpha = 0.25 + near * 0.75
          ctx.lineWidth = 0.8 + near * 1.8
          ctx.beginPath()
          ctx.moveTo(a[0], a[1])
          ctx.lineTo(b[0], b[1])
          ctx.stroke()
        })

      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(frame)
  }, [index])

  return <canvas ref={ref} aria-hidden="true" className="h-[clamp(80px,19svh,210px)] w-[clamp(100px,24svh,260px)]" />
}
