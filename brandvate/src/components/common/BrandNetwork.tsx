import { useEffect, useRef } from 'react'

type Node = {
  group: number; angle: number; r: number; bx: number; by: number; z: number
  phase: number; size: number; x: number; y: number; hot: number; wave: number
}

export default function BrandNetwork() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const palette = ['#64EAFF', '#536BFF', '#AD65FF', '#FF63CB', '#FFB05E', '#E5FF92', '#64FFCD']
    const TAU = Math.PI * 2
    const pointer = { x: 0, y: 0, active: false, id: null as number | null }
    const nodes: Node[] = []
    const edges: [number, number][] = []
    const waves: { age: number }[] = []
    let width = 1, height = 1, radius = 1, dpr = 1
    let time = 0, last = 0, collapse = 0, tiltX = 0, tiltY = 0, keyboard = false, raf = 0
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
    const mix = (a: number, b: number, f: number) => a + (b - a) * f

    // Audience segments and unique connections
    for (let i = 0; i < 126; i++) {
      const group = i % 6
      const angle = (group * TAU) / 6 + (Math.random() - 0.5) * 1.05
      const r = 0.24 + Math.sqrt(Math.random()) * 0.76
      nodes.push({
        group, angle, r, bx: Math.cos(angle) * r, by: Math.sin(angle) * r,
        z: Math.random() - 0.5, phase: Math.random() * TAU,
        size: i % 13 === 0 ? 9 : 2.5 + Math.random() * 2.5,
        x: 0, y: 0, hot: 0, wave: 0,
      })
    }
    const seen = new Set<string>()
    nodes.forEach((p, i) => {
      nodes
        .map((q, j) => ({ j, d: Math.hypot(p.bx - q.bx, p.by - q.by) }))
        .filter((q) => q.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach(({ j }) => {
          const key = `${Math.min(i, j)}:${Math.max(i, j)}`
          if (!seen.has(key)) { seen.add(key); edges.push([i, j]) }
        })
    })
    const hubs = Array.from({ length: 6 }, (_, k) =>
      nodes.filter((p) => p.group === k).reduce((a, b) => (a.r < b.r ? a : b)),
    )

    // Responsive high-DPI canvas
    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      radius = Math.min(width * 0.43, height * 0.42)
      nodes.forEach((p) => { p.x = width / 2 + p.bx * radius; p.y = height / 2 + p.by * radius })
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // Pointer, touch and keyboard interactions
    function locate(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    function ripple() { if (waves.length >= 8) waves.shift(); waves.push({ age: 0 }) }
    function release() {
      if (pointer.id !== null) {
        const id = pointer.id
        pointer.id = null
        if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
        ripple()
      }
    }
    const onMove = (e: PointerEvent) => { if (pointer.id === null || pointer.id === e.pointerId) locate(e) }
    const onDown = (e: PointerEvent) => {
      if (pointer.id !== null || e.button !== 0) return
      locate(e); pointer.id = e.pointerId; canvas.setPointerCapture(e.pointerId); ripple()
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId === pointer.id) { release(); if (e.pointerType !== 'mouse') pointer.active = false }
    }
    const onCancel = (e: PointerEvent) => {
      if (e.pointerId === pointer.id) { release(); pointer.active = false }
    }
    const onLost = (e: PointerEvent) => {
      if (e.pointerId === pointer.id) { pointer.id = null; pointer.active = false; ripple() }
    }
    const onLeave = () => { if (pointer.id === null) pointer.active = false }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); if (!keyboard) { keyboard = true; ripple() } }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); keyboard = false; ripple() }
    }
    const reset = () => { release(); keyboard = false; pointer.active = false }
    const onVisibility = () => { if (document.hidden) reset() }

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onCancel)
    canvas.addEventListener('lostpointercapture', onLost)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('keydown', onKeyDown)
    canvas.addEventListener('keyup', onKeyUp)
    canvas.addEventListener('blur', reset)
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', onVisibility)

    // Crystal material
    const vertices = [[0, -1], [0.82, -0.46], [0.96, 0.24], [0.36, 0.94], [-0.54, 0.82], [-0.94, 0.05], [-0.65, -0.65]]
    function spectrum(x: number, y: number, s: number, phase: number) {
      const grad = ctx.createLinearGradient(x - s, y - s, x + s, y + s)
      for (let i = 0; i <= 7; i++) grad.addColorStop(i / 7, palette[(i + phase) % 7])
      return grad
    }
    function outline(s: number) {
      ctx.beginPath()
      vertices.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x * s, y * s); else ctx.lineTo(x * s, y * s) })
      ctx.closePath()
    }
    function crystal(x: number, y: number, s: number, angle: number, phase: number) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(1 + tiltX * 0.3, 1 + tiltY * 0.3)
      const center = [-0.14 + tiltX * 0.3, 0.04 + tiltY * 0.3]
      outline(s); ctx.fillStyle = '#09090d'; ctx.fill()
      vertices.forEach((p, i) => {
        const q = vertices[(i + 1) % vertices.length]
        const f = ctx.createLinearGradient(p[0] * s, p[1] * s, center[0] * s, center[1] * s)
        f.addColorStop(0, i % 3 === 0 ? palette[(phase + i) % 7] : '#454653')
        f.addColorStop(0.09, i % 2 === 0 ? '#252630' : '#101116')
        f.addColorStop(0.65, '#020203'); f.addColorStop(1, '#15151c')
        ctx.beginPath(); ctx.moveTo(center[0] * s, center[1] * s)
        ctx.lineTo(p[0] * s, p[1] * s); ctx.lineTo(q[0] * s, q[1] * s)
        ctx.closePath(); ctx.fillStyle = f; ctx.fill()
      })
      outline(s); ctx.strokeStyle = spectrum(0, 0, s, phase); ctx.lineWidth = s > 20 ? 1.15 : 0.8; ctx.stroke()
      ctx.restore()
    }

    // Animation and influence physics
    function animate(now: number) {
      const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 1 / 60
      last = now
      const motion = reduced.matches ? 0.25 : 1
      time += dt * motion
      const held = pointer.id !== null || keyboard
      collapse = mix(collapse, held ? 1 : 0, 1 - Math.exp(-dt * 1.6))
      tiltX = mix(tiltX, pointer.active ? (pointer.x / width - 0.5) * 0.7 : 0, 1 - Math.exp(-dt * 5))
      tiltY = mix(tiltY, pointer.active ? (pointer.y / height - 0.5) * 0.7 : 0, 1 - Math.exp(-dt * 5))
      const cx = width / 2, cy = height / 2
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, width, height)
      for (let i = waves.length - 1; i >= 0; i--) { waves[i].age += dt; if (waves[i].age >= 2.2) waves.splice(i, 1) }
      nodes.forEach((p) => {
        const a = p.angle + time * 0.045 + Math.sin(time * 0.4 + p.phase) * 0.065
        p.wave = 0
        waves.forEach((q) => {
          p.wave = Math.max(p.wave, Math.exp(-((p.r - q.age * 0.65) ** 2) / 0.014) * (1 - q.age / 2.2))
        })
        const r = radius * p.r * (1 - collapse * 0.96) * (1 + p.wave * 0.18)
        let x = cx + Math.cos(a) * r * (1 + tiltX * p.z) + p.z * tiltX * r * 0.4
        let y = cy + Math.sin(a) * r * (1 + tiltY * p.z) + p.z * tiltY * r * 0.4
        x += Math.sin(time + p.phase) * 5 * (1 - collapse)
        y += Math.cos(time * 0.7 + p.phase) * 5 * (1 - collapse)
        p.hot = pointer.active ? clamp(1 - Math.hypot(x - pointer.x, y - pointer.y) / 120, 0, 1) : 0
        if (!held && pointer.active) { x = mix(x, pointer.x, p.hot * 0.38); y = mix(y, pointer.y, p.hot * 0.38) }
        const f = 1 - Math.exp(-dt * 6)
        p.x = mix(p.x, x, f); p.y = mix(p.y, y, f)
      })
      function connection(a: { x: number; y: number }, b: { x: number; y: number }, alpha: number, phase: number) {
        const gr = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        gr.addColorStop(0, palette[phase % 7]); gr.addColorStop(0.5, '#35323f'); gr.addColorStop(1, palette[(phase + 2) % 7])
        ctx.globalAlpha = clamp(alpha, 0, 1); ctx.strokeStyle = gr; ctx.lineWidth = 0.7
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.globalAlpha = 1
      }
      edges.forEach(([i, j], k) => {
        const a = nodes[i], b = nodes[j]
        connection(a, b, 0.23 + Math.max(a.wave, b.wave) * 0.5 + Math.max(a.hot, b.hot) * 0.25, k)
      })
      hubs.forEach((p, i) => connection({ x: cx, y: cy }, p, 0.5, i))
      nodes.forEach((p, i) => {
        if (i % 3 === 0) {
          const f = (time * 0.28 + p.phase * 0.16) % 1
          const q = held ? 1 - f : f
          ctx.fillStyle = palette[p.group]; ctx.globalAlpha = 0.3 + 0.6 * Math.sin(f * Math.PI)
          ctx.beginPath(); ctx.arc(mix(cx, p.x, q), mix(cy, p.y, q), 1.2, 0, TAU); ctx.fill(); ctx.globalAlpha = 1
        }
        crystal(p.x, p.y, p.size * (1 + p.hot * 0.6 + p.wave * 0.3), p.phase + time * 0.12, p.group)
      })
      const core = Math.min(43, radius * 0.24) + collapse * 12
      crystal(cx, cy, core, time * 0.12 + tiltX, Math.floor(time * 0.5) % 7)
      waves.forEach((q) => {
        const r = q.age * radius * 0.65
        ctx.globalAlpha = (1 - q.age / 2.2) * 0.65
        ctx.strokeStyle = spectrum(cx, cy, Math.max(1, r), Math.floor(time) % 7)
        ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1
      })
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      tabIndex={0}
      aria-label="Interactive brand network. Hold pointer or Space to attract particles; release to spread influence."
      className="block h-full w-full cursor-crosshair focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-2 focus-visible:outline-[#64eaff]"
      style={{ touchAction: 'pan-y' }}
    />
  )
}
