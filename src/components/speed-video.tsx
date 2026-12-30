"use client"

import { useEffect, useRef } from "react"
import { LoopVideo } from "@/components/loop-video"
import { listenScrollSpeed, scrollSpeed } from "@/lib/scroll-speed"
import { hasFastGPU } from "@/lib/gpu"

const vertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

// Cover-fit the video, then smear it toward the centre and split the colours
// by how fast you scroll: at rest it is the plain video, flat out it is warp speed.
const fragment = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uVid;
uniform float uSpeed;
uniform float uTime;
varying vec2 vUv;

vec2 cover(vec2 uv) {
  float s = max(uRes.x / uVid.x, uRes.y / uVid.y);
  return (uv - 0.5) * uRes / (uVid * s) + 0.5;
}

void main() {
  vec2 uv = cover(vUv);
  vec2 dir = uv - vec2(0.5);
  float dist = length(dir);
  float k = uSpeed * (0.045 + dist * 0.09);
  vec3 col = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 8; i++) {
    float t = float(i) / 7.0;
    float w = 1.0 - t * 0.6;
    vec2 p = uv - dir * k * t;
    vec2 split = dir * uSpeed * 0.018;
    col.r += texture2D(uTex, p + split).r * w;
    col.g += texture2D(uTex, p).g * w;
    col.b += texture2D(uTex, p - split).b * w;
    total += w;
  }
  col /= total;
  // A little extra light in the streaks, and a vignette that tightens with speed.
  col *= 1.0 + uSpeed * 0.18;
  float vig = smoothstep(0.95, 0.25 - uSpeed * 0.1, dist);
  col *= mix(0.78, 1.0, vig);
  gl_FragColor = vec4(col, 1.0);
}`

/**
 * The Nightshift loop, drawn through a small WebGL shader that reacts to scroll speed.
 * If WebGL is missing, or motion is reduced, the plain video shows instead.
 */
export function SpeedVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const v = video.current
    const c = canvas.current
    if (!v || !c) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !hasFastGPU()) return
    let disposed = false
    let cleanup = () => {}

    import("three").then((THREE) => {
      if (disposed) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas: c, antialias: false, alpha: false, powerPreference: "high-performance" })
      } catch {
        return
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.25 : 1.5))
      const texture = new THREE.VideoTexture(v)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.minFilter = THREE.LinearFilter
      texture.magFilter = THREE.LinearFilter
      const uniforms = {
        uTex: { value: texture },
        uRes: { value: new THREE.Vector2(1, 1) },
        uVid: { value: new THREE.Vector2(1280, 720) },
        uSpeed: { value: 0 },
        uTime: { value: 0 },
      }
      const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms })
      const geometry = new THREE.PlaneGeometry(2, 2)
      const scene = new THREE.Scene()
      scene.add(new THREE.Mesh(geometry, material))
      const camera = new THREE.Camera()

      const size = () => {
        const r = c.parentElement!.getBoundingClientRect()
        renderer.setSize(r.width, r.height, false)
        uniforms.uRes.value.set(r.width, r.height)
      }
      size()
      const ro = new ResizeObserver(size)
      ro.observe(c.parentElement!)

      let raf = 0
      let visible = false
      let speed = 0
      let stopSpeed: (() => void) | null = null
      const frame = (t: number) => {
        if (v.videoWidth) uniforms.uVid.value.set(v.videoWidth, v.videoHeight)
        const target = Math.min(1, Math.abs(scrollSpeed()) / 3200)
        speed += (target - speed) * 0.08
        uniforms.uSpeed.value = 0.04 + speed
        uniforms.uTime.value = t / 1000
        renderer.render(scene, camera)
        // Show the canvas only once real frames exist, so the poster never flashes to black.
        if (v.readyState >= 2) c.classList.add("is-live")
        raf = visible ? requestAnimationFrame(frame) : 0
      }
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        if (visible) {
          stopSpeed ??= listenScrollSpeed()
          if (!raf) raf = requestAnimationFrame(frame)
        } else {
          stopSpeed?.()
          stopSpeed = null
        }
      })
      io.observe(c)

      cleanup = () => {
        io.disconnect()
        ro.disconnect()
        cancelAnimationFrame(raf)
        stopSpeed?.()
        texture.dispose()
        material.dispose()
        geometry.dispose()
        renderer.dispose()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div className={className}>
      <LoopVideo videoRef={video} src={src} poster={poster} className="absolute inset-0 h-full w-full object-cover" />
      <canvas ref={canvas} aria-hidden="true" className="speed-canvas absolute inset-0 h-full w-full" />
    </div>
  )
}
