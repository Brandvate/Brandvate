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

const sphere = (i: number, n: number): Vec => {
  const y = 1 - (2 * (i + 0.5)) / n
  const ring = Math.sqrt(1 - y * y)
  const a = i * 2.39996323
  const k = 2.3 + between(-0.03, 0.03)
  return [Math.cos(a) * ring * k, y * k, Math.sin(a) * ring * k]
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

/** Particle positions for every shape, in scroll order: sphere, cube, diamond, bar chart, shield, sparkles, DNA. */
export function buildShapes(count: number): Float32Array[] {
  const generators = [sphere, cube, diamond, bars, shield, sparkle, helix] as ((i: number, n: number) => Vec)[]
  return generators.map((make) => {
    const out = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) out.set(make(i, count), i * 3)
    return out
  })
}
