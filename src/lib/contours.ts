// Deterministic topographic contour lines. The same seed always produces the
// same paths, so server and client renders match exactly.

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Point = [number, number]

// Closed Catmull-Rom spline through the points, expressed as cubic Béziers.
function closedSpline(points: Point[]): string {
  const n = points.length
  const f = (v: number) => v.toFixed(1)
  let d = `M${f(points[0][0])},${f(points[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`
  }
  return d + "Z"
}

export type Contour = { d: string; index: boolean }

type HillOptions = {
  seed: number
  cx: number
  cy: number
  levels: number
  baseRadius: number
  step: number
  wobble: number
  stretchX?: number
}

// One hill: nested rings whose radius wobbles with a few seeded sine waves.
// Inner rings wobble less, the way real summits tighten.
export function hill({ seed, cx, cy, levels, baseRadius, step, wobble, stretchX = 1 }: HillOptions): Contour[] {
  const rand = mulberry32(seed)
  const waves = Array.from({ length: 4 }, (_, k) => ({
    freq: k + 2,
    phase: rand() * Math.PI * 2,
    amp: (rand() * 0.6 + 0.4) / (k + 1),
  }))
  const drift = Array.from({ length: levels }, () => (rand() - 0.5) * 0.35)
  const samples = 64
  const rings: Contour[] = []

  for (let level = 0; level < levels; level++) {
    const r = baseRadius + step * level
    const amp = wobble * (0.35 + level / levels)
    const pts: Point[] = []
    for (let s = 0; s < samples; s++) {
      const theta = (s / samples) * Math.PI * 2
      let offset = 0
      for (const w of waves) offset += Math.sin(theta * w.freq + w.phase + drift[level]) * w.amp
      const radius = r + offset * amp
      pts.push([cx + Math.cos(theta) * radius * stretchX, cy + Math.sin(theta) * radius])
    }
    // Every fifth line is an index contour, drawn heavier — as on survey maps.
    rings.push({ d: closedSpline(pts), index: level % 5 === 4 })
  }
  return rings
}

export function terrain(width: number, height: number): Contour[] {
  return [
    ...hill({ seed: 41, cx: width * 0.72, cy: height * 0.42, levels: 22, baseRadius: 14, step: 26, wobble: 34, stretchX: 1.35 }),
    ...hill({ seed: 19, cx: width * 0.18, cy: height * 0.88, levels: 13, baseRadius: 10, step: 24, wobble: 26, stretchX: 1.1 }),
  ]
}
