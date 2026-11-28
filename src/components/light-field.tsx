"use client"

import { useEffect, useRef } from "react"

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`

// Domain-warped light in azure, cyan and violet; a node grid that brightens
// around the pointer like a network under a flashlight.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntro;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  vec2 p = (frag - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.045;

  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p * 1.7 + 2.2 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p * 1.7 + 2.2 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.5 + 2.6 * r);

  vec3 bg = vec3(0.012, 0.02, 0.047);
  vec3 cyan = vec3(0.345, 0.902, 1.0);
  vec3 azure = vec3(0.298, 0.553, 1.0);
  vec3 violet = vec3(0.545, 0.424, 1.0);

  vec3 light = mix(azure, violet, smoothstep(0.25, 0.85, r.x));
  light = mix(light, cyan, smoothstep(0.62, 0.95, f) * 0.7);

  vec2 m = (uMouse * uRes - 0.5 * uRes) / uRes.y;
  float aspect = uRes.x / uRes.y;
  // Light pools toward the upper right and leans toward the pointer.
  vec2 focus = mix(vec2(0.42 * aspect, 0.32), m, 0.25);
  float pool = smoothstep(1.55, 0.0, length((p - focus) * vec2(0.8, 1.15)));
  float band = smoothstep(0.32, 1.05, f * 1.45);
  vec3 col = bg + light * band * pool * 0.74 * uIntro;
  col += violet * smoothstep(0.55, 1.0, r.y) * pool * 0.12 * uIntro;

  // Soft key light from the pointer.
  float d = length(p - m);
  col += azure * 0.16 * exp(-d * d * 5.0) * uIntro;

  // Network nodes: faint everywhere, bright near the pointer.
  float cell = 30.0 * (uRes.y / 900.0);
  vec2 g = fract(frag / cell) - 0.5;
  float node = smoothstep(0.075, 0.0, length(g));
  float near = exp(-d * d * 9.0);
  col += vec3(0.62, 0.74, 1.0) * node * (0.028 + 0.55 * near) * uIntro;
  // Grid lines appear only inside the pointer's light.
  vec2 gl = abs(fract(frag / cell) - 0.5);
  float line = smoothstep(0.012, 0.0, min(gl.x, gl.y) - 0.0);
  col += vec3(0.35, 0.55, 1.0) * line * near * 0.12 * uIntro;

  // Vignette and fade into the page at the bottom.
  col *= smoothstep(1.35, 0.25, length((uv - vec2(0.55, 0.55)) * vec2(1.1, 1.3)));
  col = mix(bg * 0.6, col, smoothstep(0.0, 0.28, uv.y));

  col += (hash(frag + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`

export function LightField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "high-performance" })
    if (!gl) {
      canvas.dataset.fallback = "true"
      return
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.dataset.fallback = "true"
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "a")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, "uRes")
    const uTime = gl.getUniformLocation(prog, "uTime")
    const uMouse = gl.getUniformLocation(prog, "uMouse")
    const uIntro = gl.getUniformLocation(prog, "uIntro")

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const coarse = window.matchMedia("(pointer: coarse)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.5)

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const mouse = { x: 0.72, y: 0.62 }
    const target = { x: 0.72, y: 0.62 }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      target.x = (e.clientX - rect.left) / rect.width
      target.y = 1 - (e.clientY - rect.top) / rect.height
    }
    window.addEventListener("pointermove", onMove, { passive: true })

    let raf = 0
    let visible = true
    const start = performance.now()
    const draw = (now: number) => {
      const t = (now - start) / 1000
      mouse.x += (target.x - mouse.x) * 0.06
      mouse.y += (target.y - mouse.y) * 0.06
      gl.uniform1f(uTime, t + 12)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uIntro, reduce ? 1 : Math.min(1, t / 1.6))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now: number) => {
      draw(now)
      if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }

    if (reduce) {
      draw(performance.now() + 4000)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && visible && !reduce) raf = requestAnimationFrame(loop)
    }
    document.addEventListener("visibilitychange", onVis)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", onVis)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full bg-[radial-gradient(900px_600px_at_75%_25%,rgb(76_141_255/0.35),transparent_60%),radial-gradient(700px_500px_at_95%_60%,rgb(139_108_255/0.3),transparent_60%)] ${className}`}
    />
  )
}
