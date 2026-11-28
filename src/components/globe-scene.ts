import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three"
import { GLOBE_MASKS } from "@/lib/globe-land"

type City = { lat: number; lng: number }

const HOME: City = { lat: 41.3275, lng: 19.8187 } // Tirana
const CITIES: City[] = [
  { lat: 51.5072, lng: -0.1276 }, // London
  { lat: 52.3676, lng: 4.9041 }, // Amsterdam
  { lat: 52.52, lng: 13.405 }, // Berlin
  { lat: 47.3769, lng: 8.5417 }, // Zurich
  { lat: 59.3293, lng: 18.0686 }, // Stockholm
  { lat: 41.0082, lng: 28.9784 }, // Istanbul
  { lat: 25.2048, lng: 55.2708 }, // Dubai
  { lat: 40.7128, lng: -74.006 }, // New York
]

const TAU = Math.PI * 2
const CAMERA_Z = 4.85 // the sphere fills ~72% of the canvas, leaving room for arcs and glow

// Same convention as the generated land mask: lat = asin(y), lng = atan2(-z, x).
function toVec({ lat, lng }: City) {
  const la = (lat * Math.PI) / 180
  const lo = (lng * Math.PI) / 180
  return new Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo))
}

function landPositions(points: number, land: string) {
  const bits = atob(land)
  const golden = Math.PI * (3 - Math.sqrt(5))
  const out: number[] = []
  for (let i = 0; i < points; i++) {
    if (!(bits.charCodeAt(i >> 3) & (1 << (i & 7)))) continue
    const y = 1 - ((i + 0.5) * 2) / points
    const r = Math.sqrt(1 - y * y)
    const phi = i * golden
    out.push(Math.cos(phi) * r, y, Math.sin(phi) * r)
  }
  return new Float32Array(out)
}

const DOT_VERT = /* glsl */ `
uniform float uSize;
uniform float uPixelRatio;
uniform float uTime;
uniform vec3 uHome;
varying float vFacing;
varying float vLat;
varying float vTwinkle;
varying float vHome;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vFacing = dot(normalize(world.xyz), normalize(cameraPosition - world.xyz));
  vLat = position.y;
  vTwinkle = 0.82 + 0.18 * sin(uTime * 1.4 + dot(position, vec3(37.0, 17.0, 29.0)));
  vHome = smoothstep(0.9955, 0.9998, dot(position, uHome));
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + vHome * 0.5) * uPixelRatio * (3.0 / -mv.z);
}
`
const DOT_FRAG = /* glsl */ `
varying float vFacing;
varying float vLat;
varying float vTwinkle;
varying float vHome;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.18, d);
  vec3 violet = vec3(0.60, 0.48, 1.0);
  vec3 azure = vec3(0.33, 0.58, 1.0);
  vec3 cyan = vec3(0.42, 0.93, 1.0);
  vec3 col = mix(violet, azure, smoothstep(-0.7, 0.05, vLat));
  col = mix(col, cyan, smoothstep(0.3, 0.88, vLat));
  col = mix(col, vec3(0.85, 1.0, 1.0), vHome);
  float f = smoothstep(0.0, 0.62, vFacing);
  gl_FragColor = vec4(col * (0.5 + 0.85 * f + vHome) * vTwinkle, a * (0.22 + 0.78 * f));
}
`
const SHELL_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`
// Dark planet body: hides the far side, soft key light, blue limb.
const BODY_FRAG = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float f = clamp(dot(vNormal, vView), 0.0, 1.0);
  vec3 col = mix(vec3(0.012, 0.022, 0.06), vec3(0.04, 0.08, 0.18), pow(f, 1.6) * 0.6);
  float key = pow(max(dot(vNormal, normalize(vec3(-0.45, 0.55, 0.7))), 0.0), 6.0);
  col += vec3(0.25, 0.45, 1.0) * key * 0.12;
  col += vec3(0.32, 0.56, 1.0) * pow(1.0 - f, 3.2) * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`
// Atmosphere drawn on the inside of a larger sphere: brightest at the planet's
// edge, fading to nothing at its own silhouette.
const ATMOS_FRAG = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float k = clamp(-dot(vNormal, vView), 0.0, 1.0);
  float i = pow(smoothstep(0.0, 0.6, k), 1.9);
  vec3 col = mix(vec3(0.55, 0.42, 1.0), vec3(0.32, 0.64, 1.0), i);
  gl_FragColor = vec4(col, i * 0.85);
}
`
const ARC_VERT = /* glsl */ `
varying float vT;
void main() {
  vT = uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
const ARC_FRAG = /* glsl */ `
uniform float uHead;
uniform float uGain;
varying float vT;
void main() {
  float d = vT - uHead;
  float head = exp(-d * d * 320.0);
  float tail = d < 0.0 ? exp(d * 6.0) * 0.7 : 0.0;
  float ends = smoothstep(0.0, 0.035, vT) * smoothstep(1.0, 0.965, vT);
  vec3 col = mix(vec3(0.42, 0.93, 1.0), vec3(0.68, 0.56, 1.0), vT);
  gl_FragColor = vec4(col * (1.0 + head), (0.26 + tail + head * 1.2) * ends * uGain);
}
`
const SPRITE_VERT = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
uniform float uPixelRatio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixelRatio * (3.0 / -mv.z);
}
`
const SPRITE_FRAG = /* glsl */ `
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float core = smoothstep(0.16, 0.0, d);
  float halo = smoothstep(0.5, 0.0, d) * 0.5;
  gl_FragColor = vec4(vColor * (core * 1.6 + halo), core + halo);
}
`

type Options = {
  el: HTMLElement
  canvas: HTMLCanvasElement
  label: HTMLElement | null
  onReady: () => void
  onInteract: () => void
}

export function mountGlobe({ el, canvas, label, onReady, onInteract }: Options) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const small = window.matchMedia("(max-width: 767px)").matches
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2)

  // On dense screens the pixels already smooth the edges; skipping MSAA there keeps
  // each frame well inside a 120 Hz budget.
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ canvas, antialias: dpr < 1.5, alpha: true, powerPreference: "high-performance" })
  } catch {
    return null
  }
  renderer.setPixelRatio(dpr)
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, CAMERA_Z)

  const globe = new Group()
  scene.add(globe)

  const sphere = new SphereGeometry(1, 72, 48)
  const body = new Mesh(sphere, new ShaderMaterial({ vertexShader: SHELL_VERT, fragmentShader: BODY_FRAG }))
  body.scale.setScalar(0.992)
  globe.add(body)

  const home = toVec(HOME)

  const dotMat = new ShaderMaterial({
    vertexShader: DOT_VERT,
    fragmentShader: DOT_FRAG,
    uniforms: { uSize: { value: 2.6 }, uPixelRatio: { value: dpr }, uTime: { value: 0 }, uHome: { value: home } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const dots = new Points(new BufferGeometry(), dotMat)
  globe.add(dots)

  // Keep roughly 4.6 CSS px between dots whatever the rendered size: a dense
  // grid at a small size aliases into moiré bands.
  let mask = -1
  const fitDots = (size: number) => {
    const r = size * 0.36
    const want = (4 * Math.PI * r * r) / (4.6 * 4.6)
    let next = GLOBE_MASKS.findIndex((m) => m.points >= want * 0.8)
    if (next === -1) next = GLOBE_MASKS.length - 1
    const { points, land } = GLOBE_MASKS[next]
    dotMat.uniforms.uSize.value = Math.min(3.4, Math.max(1.4, 0.62 * Math.sqrt((4 * Math.PI) / points) * r))
    if (next === mask) return
    mask = next
    const geo = new BufferGeometry()
    geo.setAttribute("position", new BufferAttribute(landPositions(points, land), 3))
    dots.geometry.dispose()
    dots.geometry = geo
  }

  const atmos = new Mesh(
    sphere,
    new ShaderMaterial({
      vertexShader: SHELL_VERT,
      fragmentShader: ATMOS_FRAG,
      side: BackSide,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  )
  atmos.scale.setScalar(1.2)
  scene.add(atmos)

  // Arcs from Tirana. Each carries a pulse that travels out and lands.
  const arcs = CITIES.map((city, i) => {
    const end = toVec(city)
    const angle = home.angleTo(end)
    const lift = 0.04 + angle * 0.22
    const pts: Vector3[] = []
    for (let s = 0; s <= 48; s++) {
      const t = s / 48
      const a = Math.sin((1 - t) * angle) / Math.sin(angle)
      const b = Math.sin(t * angle) / Math.sin(angle)
      pts.push(
        home
          .clone()
          .multiplyScalar(a)
          .add(end.clone().multiplyScalar(b))
          .normalize()
          .multiplyScalar(1.002 + lift * Math.sin(Math.PI * t)),
      )
    }
    const curve = new CatmullRomCurve3(pts)
    // A crisp core plus a wide, faint sleeve that reads as glow.
    const uHead = { value: -1 }
    const arcMat = (gain: number) =>
      new ShaderMaterial({
        vertexShader: ARC_VERT,
        fragmentShader: ARC_FRAG,
        uniforms: { uHead, uGain: { value: gain } },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      })
    globe.add(new Mesh(new TubeGeometry(curve, 120, 0.0042, 6, false), arcMat(1)))
    globe.add(new Mesh(new TubeGeometry(curve, 120, 0.014, 8, false), arcMat(0.22)))
    return { curve, uHead, end, offset: (i * 0.37) % 1, speed: 0.14 + (i % 3) * 0.03 }
  })

  // Glow sprites: city markers, travelling pulse heads, and Tirana.
  const n = CITIES.length
  const count = n * 2 + 1
  const sPos = new Float32Array(count * 3)
  const sSize = new Float32Array(count)
  const sCol = new Float32Array(count * 3)
  arcs.forEach((a, i) => {
    sPos.set([a.end.x * 1.004, a.end.y * 1.004, a.end.z * 1.004], i * 3)
    sSize[i] = 6
    sCol.set([0.66, 0.58, 1.0], i * 3)
    sCol.set([0.62, 0.96, 1.0], (n + i) * 3)
  })
  sPos.set([home.x * 1.006, home.y * 1.006, home.z * 1.006], n * 2 * 3)
  sSize[n * 2] = 15
  sCol.set([0.5, 0.96, 1.0], n * 2 * 3)
  const spriteGeo = new BufferGeometry()
  const posAttr = new BufferAttribute(sPos, 3)
  const sizeAttr = new BufferAttribute(sSize, 1)
  spriteGeo.setAttribute("position", posAttr)
  spriteGeo.setAttribute("aSize", sizeAttr)
  spriteGeo.setAttribute("aColor", new BufferAttribute(sCol, 3))
  globe.add(
    new Points(
      spriteGeo,
      new ShaderMaterial({
        vertexShader: SPRITE_VERT,
        fragmentShader: SPRITE_FRAG,
        uniforms: { uPixelRatio: { value: dpr } },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    ),
  )

  // Two rings breathing out of Tirana.
  const ringGeo = new RingGeometry(0.028, 0.032, 64)
  const rings = [0, 0.5].map((phase) => {
    const mat = new MeshBasicMaterial({
      color: 0x58e6ff,
      transparent: true,
      opacity: 0,
      side: DoubleSide,
      depthWrite: false,
      blending: AdditiveBlending,
    })
    const ring = new Mesh(ringGeo, mat)
    ring.position.copy(home).multiplyScalar(1.004)
    ring.lookAt(home.clone().multiplyScalar(2))
    globe.add(ring)
    return { ring, mat, phase }
  })

  // Face Tirana, tilted so it sits just above the centre.
  const baseY = -((HOME.lng * Math.PI) / 180) - Math.PI / 2
  globe.rotation.order = "XYZ"
  globe.rotation.x = 0.56
  globe.rotation.y = baseY

  // Horizontal drag spins the globe; vertical swipes keep scrolling the page.
  let dragging = false
  let lastX = 0
  let drag = 0
  let velocity = 0
  let lastInput = -1e9
  let touched = false
  const down = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    if (e.pointerType === "mouse") e.preventDefault()
    dragging = true
    lastX = e.clientX
    velocity = 0
    lastInput = performance.now()
    if (!touched) {
      touched = true
      onInteract()
    }
  }
  const move = (e: PointerEvent) => {
    if (!dragging) return
    const dx = (e.clientX - lastX) * 0.0055
    lastX = e.clientX
    drag += dx
    velocity = dx
    lastInput = performance.now()
    if (reduce) requestAnimationFrame(frame)
  }
  const up = () => {
    if (!dragging) return
    dragging = false
    lastInput = performance.now()
  }
  el.addEventListener("pointerdown", down)
  window.addEventListener("pointermove", move, { passive: true })
  window.addEventListener("pointerup", up)
  window.addEventListener("pointercancel", up)

  let width = 1
  let height = 1
  let left = 0
  let viewport = 0
  let pillWidth = 0
  const pill = label?.querySelector<HTMLElement>("[data-pill]") ?? null
  const resize = () => {
    const r = el.getBoundingClientRect()
    width = Math.max(1, r.width)
    height = Math.max(1, r.height)
    left = r.left
    viewport = document.documentElement.clientWidth
    pillWidth = pill?.offsetWidth ?? 0
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    fitDots(Math.min(width, height))
    if (reduce) requestAnimationFrame(frame)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  const world = new Vector3()
  const toCam = new Vector3()
  const head = new Vector3()
  const placeLabel = () => {
    if (!label) return
    world.copy(home).multiplyScalar(1.006).applyMatrix4(globe.matrixWorld)
    const facing = toCam.copy(camera.position).sub(world).normalize().dot(head.copy(world).normalize())
    world.project(camera)
    const x = ((world.x + 1) / 2) * width
    // Flip the tag to the left of the marker when it would run off the screen.
    const side = left + x - 16 + pillWidth > viewport - 12 ? "left" : "right"
    if (label.dataset.side !== side) label.dataset.side = side
    label.style.transform = `translate3d(${x}px, ${((1 - world.y) / 2) * height}px, 0)`
    label.style.opacity = String(Math.max(0, Math.min(1, (facing - 0.2) * 4)))
  }

  const start = performance.now()
  let last = start
  function frame(now: number) {
    const t = (now - start) / 1000
    const k = Math.min(3, ((now - last) / 1000) * 60)
    last = now
    if (!dragging) {
      velocity *= Math.pow(0.93, k)
      drag += velocity * k
      if (now - lastInput > 2600) {
        const target = Math.round(drag / TAU) * TAU
        drag += (target - drag) * (1 - Math.pow(0.985, k))
      }
    }
    globe.rotation.y = baseY + drag + (reduce ? 0 : Math.sin(t * 0.14) * 0.38)
    dotMat.uniforms.uTime.value = t

    arcs.forEach((a, i) => {
      const h = reduce ? 0.62 : ((t * a.speed + a.offset) % 1.55) - 0.1
      a.uHead.value = h
      const live = h > 0 && h < 1
      if (live) a.curve.getPointAt(h, head)
      posAttr.setXYZ(n + i, head.x, head.y, head.z)
      sizeAttr.setX(n + i, live ? 8 : 0)
      const landed = h > 1 ? Math.max(0, 1 - (h - 1) / 0.3) : 0
      sizeAttr.setX(i, 6 + landed * 12)
    })
    posAttr.needsUpdate = true
    sizeAttr.needsUpdate = true

    rings.forEach(({ ring, mat, phase }) => {
      const p = reduce ? 0.35 + phase * 0.5 : (t * 0.42 + phase) % 1
      ring.scale.setScalar(1 + p * 2.4)
      mat.opacity = 0.75 * (1 - p) * (1 - p)
    })

    renderer.render(scene, camera)
    placeLabel()
  }

  let raf = 0
  let visible = true
  const loop = (now: number) => {
    frame(now)
    raf = requestAnimationFrame(loop)
  }
  const run = () => {
    cancelAnimationFrame(raf)
    if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(loop)
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  })
  io.observe(el)
  document.addEventListener("visibilitychange", run)

  resize()
  frame(performance.now())
  onReady()
  run()

  return {
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", run)
      el.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
      scene.traverse((o) => {
        const m = o as Partial<Mesh>
        m.geometry?.dispose()
        const mat = m.material
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
        else mat?.dispose()
      })
      renderer.dispose()
    },
  }
}
