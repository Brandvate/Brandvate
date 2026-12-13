type Vec = [number, number, number]

const TAU = Math.PI * 2
const r = Math.random
const between = (a: number, b: number) => a + (b - a) * r()
const pick = <T,>(list: T[]) => list[Math.floor(r() * list.length)]
const lerp3 = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** A point on the edges (50%) or faces of a box. */
function box([cx, cy, cz]: Vec, [w, h, d]: Vec): Vec {
  const half = [w / 2, h / 2, d / 2]
  const p: Vec = [between(-half[0], half[0]), between(-half[1], half[1]), between(-half[2], half[2])]
  if (r() < 0.5) {
    const axis = Math.floor(r() * 3)
    for (let k = 0; k < 3; k++) if (k !== axis) p[k] = (r() < 0.5 ? -1 : 1) * half[k]
  } else {
    const area = [h * d, w * d, w * h]
    let u = r() * (area[0] + area[1] + area[2])
    const axis = u < area[0] ? 0 : u < area[0] + area[1] ? 1 : 2
    p[axis] = (r() < 0.5 ? -1 : 1) * half[axis]
  }
  return [cx + p[0], cy + p[1], cz + p[2]]
}

/** A point on the edges (55%) or triangles of a mesh. */
function mesh(v: Vec[], tris: number[][], edges: number[][]): Vec {
  if (r() < 0.55) {
    const [a, b] = pick(edges)
    return lerp3(v[a], v[b], r())
  }
  const [a, b, c] = pick(tris)
  let s = r(), t = r()
  if (s + t > 1) { s = 1 - s; t = 1 - t }
  return [0, 1, 2].map((k) => v[a][k] + s * (v[b][k] - v[a][k]) + t * (v[c][k] - v[a][k])) as Vec
}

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

const cube = (): Vec => box([0, 0, 0], [3.2, 3.2, 3.2])

const diamond = (() => {
  const ring = (radius: number, y: number, offset: number): Vec[] =>
    Array.from({ length: 8 }, (_, k) => [Math.cos(offset + (k * TAU) / 8) * radius, y, Math.sin(offset + (k * TAU) / 8) * radius])
  const v: Vec[] = [...ring(2.1, 0.3, 0), ...ring(1.15, 1.1, Math.PI / 8), [0, -2.4, 0], [0, 1.1, 0]]
  const tris: number[][] = []
  const edges: number[][] = []
  for (let k = 0; k < 8; k++) {
    const n = (k + 1) % 8
    tris.push([k, n, 8 + k], [n, 8 + n, 8 + k], [8 + k, 8 + n, 17], [k, n, 16])
    edges.push([k, n], [8 + k, 8 + n], [k, 8 + k], [n, 8 + k], [k, 16])
  }
  return (): Vec => mesh(v, tris, edges)
})()

const bars = (): Vec => {
  const u = r()
  if (u < 0.7) {
    const k = Math.floor(r() * 5)
    const h = [1.2, 1.9, 1.5, 2.6, 3.4][k]
    return box([-1.6 + k * 0.8, -2 + h / 2, 0], [0.55, h, 0.55])
  }
  const a: Vec = [-2.4, -0.6, 0]
  const b: Vec = [2.4, 2.7, 0]
  if (u < 0.92) return lerp3(a, b, r())
  const back = Math.atan2(a[1] - b[1], a[0] - b[0]) + (r() < 0.5 ? -0.5 : 0.5)
  const len = r() * 0.8
  return [b[0] + Math.cos(back) * len, b[1] + Math.sin(back) * len, 0]
}

const helix = (): Vec => {
  const t = between(-1, 1)
  const angle = t * 3.3 * TAU
  const strand = (offset: number): Vec => [Math.cos(angle + offset) * 1.2, t * 3.2, Math.sin(angle + offset) * 1.2]
  const u = r()
  const jitter = () => between(-0.04, 0.04)
  const p = u < 0.76 ? strand(u < 0.38 ? 0 : Math.PI) : lerp3(strand(0), strand(Math.PI), r())
  return [p[0] + jitter(), p[1] + jitter(), p[2] + jitter()]
}

const sparkle = (): Vec => {
  const u = r()
  const [cx, cy, size] = u < 0.6 ? [0, 0, 2.6] : u < 0.8 ? [2.4, 1.7, 1] : [-2.3, -1.6, 1]
  const t = r() * TAU
  const k = r() < 0.4 ? 1 : Math.pow(r(), 0.6)
  return [cx + Math.pow(Math.cos(t), 3) * size * k, cy + Math.pow(Math.sin(t), 3) * size * k, between(-0.2, 0.2) * (1 - k)]
}

const shield = (() => {
  const outline: [number, number][] = [[-1.7, 1.5], [0, 2.1], [1.7, 1.5], [1.7, -0.4], [0, -2.3], [-1.7, -0.4]]
  const tick: [number, number][] = [[-0.7, 0], [-0.2, -0.6], [0.8, 0.7]]
  return (): Vec => {
    if (r() < 0.15) {
      const [a, b] = r() < 0.35 ? [tick[0], tick[1]] : [tick[1], tick[2]]
      const t = r()
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, between(-0.15, 0.15)]
    }
    const u = r()
    const scale = u < 0.5 ? 1 : u < 0.8 ? 0.8 : 0.6
    const k = Math.floor(r() * 6)
    const [a, b] = [outline[k], outline[(k + 1) % 6]]
    const t = r()
    return [(a[0] + (b[0] - a[0]) * t) * scale, (a[1] + (b[1] - a[1]) * t) * scale, between(-0.3, 0.3) * scale]
  }
})()

/** Particle positions for every shape, in scroll order: BV logo, cube, diamond, bar chart, shield, sparkles, DNA. */
export function buildShapes(count: number): Float32Array[] {
  const generators = [logo, cube, diamond, bars, shield, sparkle, helix] as ((i: number, n: number) => Vec)[]
  return generators.map((make) => {
    const out = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) out.set(make(i, count), i * 3)
    return out
  })
}

/** Particle positions that spell a word (sampled from rendered text), about 6.4 units wide. */
export function buildWordmark(count: number, text = 'Brandvate'): Float32Array {
  const W = 1200, H = 260
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const g = canvas.getContext('2d')!
  g.fillStyle = '#fff'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = '800 180px "Plus Jakarta Sans", Arial, sans-serif'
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
