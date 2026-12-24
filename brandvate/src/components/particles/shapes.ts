type Vec = [number, number, number]
type P2 = [number, number]

const TAU = Math.PI * 2
const r = Math.random
const between = (a: number, b: number) => a + (b - a) * r()
const lerp3 = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** BV logo outlines (holes included), traced from the brand mark. Pieces never overlap, so even-odd fill is exact. */
const LOGO: [number, number][][] = [
  [[-2.604, 2.237], [-0.004, -2.259], [0.776, -0.905], [-0.004, 0.446], [-0.526, 0.45], [-0.269, 0.901], [-1.041, 2.237]],
  [[-0.791, 0.006], [-0.269, -0.002], [0.257, -0.909], [-0.004, -1.36]],
  [[-1.832, 1.808], [-1.313, 1.808], [-0.787, 0.905], [-1.052, 0.45]],
  [[2.604, 2.259], [2.235, 2.252], [1.627, 1.188], [1.806, 0.879]],
  [[1.851, 2.259], [1.489, 2.259], [1.149, 1.681], [1.149, 1.647], [1.325, 1.345]],
  [[0.257, 2.259], [1.246, 0.55], [1.052, 0.215], [0.862, 0.543], [0.966, 0.729], [0.784, 1.047], [0.496, 0.55], [1.056, -0.424], [1.616, 0.543], [0.631, 2.248]],
  [[-0.496, 2.259], [0.299, 0.879], [0.485, 1.196], [-0.123, 2.248]],
]
const LOGO_EDGES = LOGO.flatMap((poly) => poly.map((a, k) => [a, poly[(k + 1) % poly.length]] as const))
const LOGO_LENGTHS = LOGO_EDGES.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]))
const LOGO_PERIMETER = LOGO_LENGTHS.reduce((sum, l) => sum + l, 0)

const insideLogo = (x: number, y: number) => {
  let inside = false
  for (const poly of LOGO) {
    for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      const [x1, y1] = poly[a], [x2, y2] = poly[b]
      if ((y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside
    }
  }
  return inside
}

/** A point on the logo's edges (20%) or filled area. */
const logo = (): Vec => {
  if (r() < 0.2) {
    let u = r() * LOGO_PERIMETER
    let k = 0
    while (u > LOGO_LENGTHS[k]) u -= LOGO_LENGTHS[k++]
    const [a, b] = LOGO_EDGES[k]
    return lerp3([a[0], a[1], 0], [b[0], b[1], 0], u / LOGO_LENGTHS[k]).map((v, i) => (i === 2 ? between(-0.08, 0.08) : v)) as Vec
  }
  for (;;) {
    const x = between(-2.61, 2.61), y = between(-2.27, 2.27)
    if (insideLogo(x, y)) return [x, y, between(-0.08, 0.08)]
  }
}

/** Random point along a polyline (closed by default). */
const path = (pts: P2[], closed = true) => {
  const segs = pts.map((a, k) => [a, pts[(k + 1) % pts.length]] as const).slice(0, closed ? pts.length : -1)
  const len = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]))
  const total = len.reduce((sum, l) => sum + l, 0)
  return (): P2 => {
    let u = r() * total
    let k = 0
    while (k < segs.length - 1 && u > len[k]) u -= len[k++]
    const [a, b] = segs[k]
    const t = u / len[k]
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
}

const circle = (cx: number, cy: number, rad: number) =>
  path(Array.from({ length: 28 }, (_, k): P2 => [cx + Math.cos((k * TAU) / 28) * rad, cy + Math.sin((k * TAU) / 28) * rad]))

const rect = (x0: number, y0: number, x1: number, y1: number) => path([[x0, y0], [x1, y0], [x1, y1], [x0, y1]])
const fill = (x0: number, y0: number, x1: number, y1: number) => (): P2 => [between(x0, x1), between(y0, y1)]

/** Weighted mix of 2D parts, flattened into a thin 3D slab. */
const flat = (parts: [number, () => P2][], depth = 0.12) => {
  const total = parts.reduce((sum, [w]) => sum + w, 0)
  return (): Vec => {
    let u = r() * total
    let k = 0
    while (k < parts.length - 1 && u > parts[k][0]) u -= parts[k++][0]
    const [x, y] = parts[k][1]()
    return [x, y, between(-depth, depth)]
  }
}

/** Thick line through the points. */
const stroke = (pts: P2[], width = 0.08) => {
  const line = path(pts, false)
  return (): P2 => {
    const [x, y] = line()
    return [x + between(-width, width), y + between(-width, width)]
  }
}

/** Growing bar graph: four rising bars on a baseline. */
const barGraph = flat([
  ...[-0.7, 0.2, 1.1, 2.1].flatMap((top, i): [number, () => P2][] => {
    const x = -1.95 + i * 1.05
    const height = top + 1.9
    return [
      [height * 5, rect(x, -1.9, x + 0.75, top)],
      [height * 3, fill(x, -1.9, x + 0.75, top)],
    ]
  }),
  [10, stroke([[-2.3, -2.1], [2.3, -2.1]], 0.03)],
], 0.15)

/** "www." */
const www = flat([
  ...[-2.4, -0.95, 0.5].map((x): [number, () => P2] => [
    30,
    stroke([[x, 0.7], [x + 0.33, -0.7], [x + 0.65, 0.3], [x + 0.97, -0.7], [x + 1.3, 0.7]]),
  ]),
  [3, circle(2.2, -0.6, 0.1)],
  [3, fill(2.11, -0.69, 2.29, -0.51)],
])

/** "SMM" */
const S: P2[] = [[1, 0.7], [0.75, 1], [0.25, 1], [0, 0.7], [0, 0.3], [0.25, 0.05], [0.75, -0.05], [1, -0.3], [1, -0.7], [0.75, -1], [0.25, -1], [0, -0.7]]
const letterM = (x: number) => stroke([[x, -0.9], [x, 0.9], [x + 0.72, -0.15], [x + 1.45, 0.9], [x + 1.45, -0.9]])
const smm = flat([
  [28, stroke(S.map(([x, y]): P2 => [-2.32 + x * 1.25, y * 0.9]))],
  [36, letterM(-0.82)],
  [36, letterM(0.88)],
])

/** Wireframe globe: latitude rings, meridians and a light surface, tilted. */
const globe = (): Vec => {
  const R = 2.2, u = r(), a = r() * TAU
  let p: Vec
  if (u < 0.4) {
    const lat = ((Math.floor(r() * 5) - 2) * 30 * Math.PI) / 180
    p = [Math.cos(lat) * Math.cos(a) * R, Math.sin(lat) * R, Math.cos(lat) * Math.sin(a) * R]
  } else if (u < 0.8) {
    const lon = (Math.floor(r() * 6) * Math.PI) / 6
    p = [Math.cos(a) * Math.cos(lon) * R, Math.sin(a) * R, Math.cos(a) * Math.sin(lon) * R]
  } else {
    const y = between(-1, 1), ring = Math.sqrt(1 - y * y)
    p = [Math.cos(a) * ring * R, y * R, Math.sin(a) * ring * R]
  }
  const tilt = 0.35
  return [p[0] * Math.cos(tilt) - p[1] * Math.sin(tilt), p[0] * Math.sin(tilt) + p[1] * Math.cos(tilt), p[2]]
}

/** Particle positions for every shape, in scroll order: BV logo, bar graph, www., globe, SMM. */
export function buildShapes(count: number): Float32Array[] {
  const generators = [logo, barGraph, www, globe, smm] as (() => Vec)[]
  return generators.map((make) => {
    const out = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) out.set(make(), i * 3)
    return out
  })
}

/** Particle positions that spell a word (sampled from rendered text), about 9 units wide. */
export function buildWordmark(count: number, text = 'Brandvate'): Float32Array {
  const W = 1200, H = 260
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const g = canvas.getContext('2d')!
  g.fillStyle = '#fff'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = '800 180px Para, "EB Garamond", serif'
  g.fillText(text, W / 2, H / 2)

  const data = g.getImageData(0, 0, W, H).data
  const lit: number[] = []
  let minX = W, maxX = 0, minY = H, maxY = 0
  for (let i = 0; i < W * H; i++) {
    if (data[i * 4 + 3] < 128) continue
    const x = i % W, y = Math.floor(i / W)
    lit.push(i)
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }

  const out = new Float32Array(count * 3)
  if (!lit.length) return out
  const scale = 9 / (maxX - minX), cx = (minX + maxX) / 2, cy = (minY + maxY) / 2
  for (let i = 0; i < count; i++) {
    const px = lit[Math.floor(r() * lit.length)]
    out[i * 3] = ((px % W) - cx + r() - 0.5) * scale - 1
    out[i * 3 + 1] = -(Math.floor(px / W) - cy + r() - 0.5) * scale
    out[i * 3 + 2] = between(-0.05, 0.05)
  }
  return out
}

/** Points along the cube and the three rings, centred on 0 and about 2 units tall. */
export function packageShapes(count: number) {
  const cube = [[100, 15, 165, 50], [165, 50, 165, 130], [165, 130, 100, 170], [100, 170, 35, 130], [35, 130, 35, 50], [35, 50, 100, 15], [35, 50, 100, 88], [100, 88, 165, 50], [100, 88, 100, 170]]
  const rings = [[100, 58], [70, 112], [130, 112]]
  const out = new Float32Array(count * 2)
  for (let n = 0; n < count; n++) {
    let x: number, y: number
    if (n % 2 === 0) {
      const [x1, y1, x2, y2] = cube[Math.floor(Math.random() * cube.length)]
      const t = Math.random()
      const s = Math.random() < 0.55 ? 1 : 1 - Math.floor(Math.random() * 8) * 0.12
      x = 100 + (x1 + (x2 - x1) * t - 100) * s
      y = 90 + (y1 + (y2 - y1) * t - 90) * s
    } else {
      const [cx, cy] = rings[Math.floor(Math.random() * 3)]
      const a = Math.random() * Math.PI * 2
      const k = Math.random()
      const turn = (Math.floor(Math.random() * 30) / 30) * Math.PI * 2
      // half on the two ring edges, half on the small loops between them
      let dx = Math.cos(a) * (k < 0.25 ? 49 : 23)
      let dy = Math.sin(a) * (k < 0.25 ? 49 : 23)
      if (k > 0.5) {
        const lx = 36 + 13 * Math.cos(a)
        const ly = 6 * Math.sin(a)
        dx = lx * Math.cos(turn) - ly * Math.sin(turn)
        dy = lx * Math.sin(turn) + ly * Math.cos(turn)
      }
      x = cx + dx
      y = cy + dy
    }
    out[n * 2] = (x - 100) / 90
    out[n * 2 + 1] = (90 - y) / 90
  }
  return out
}
