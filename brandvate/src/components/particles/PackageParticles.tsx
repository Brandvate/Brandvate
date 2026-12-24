import { useEffect, useRef } from 'react'
import { packageShapes } from './shapes'

const COUNT = 1400

export default function PackageParticles({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const art = packageShapes(COUNT * 2) // even points: cube, odd points: rings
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
      ctx.fillStyle = '#E5C158'
      const unit = Math.min(h * 0.5, w / 2.5)
      const t = reduced ? 0 : time / 1000

      for (let n = 0; n < COUNT; n++) {
        const i = (n * 2 + index) * 2
        let x = w / 2 + art[i] * unit + Math.sin(t + n) * 0.8
        let y = h / 2 - art[i + 1] * unit + Math.cos(t * 0.8 + n) * 0.8
        const dx = x - mouse.x
        const dy = y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 50 && d > 0) {
          x += (dx / d) * (50 - d) * 0.6
          y += (dy / d) * (50 - d) * 0.6
        }
        ctx.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(t + n * 7))
        ctx.fillRect(x, y, 1.4, 1.4)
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
