"use client"

import { useEffect, useRef } from "react"
import { listenScrollSpeed, scrollSpeed } from "@/lib/scroll-speed"

const SEGMENTS = 12
// Gear changes, in km/h, like an automatic gearbox.
const GEARS = [1, 35, 75, 120, 170, 225]

/**
 * A small racing HUD in the corner: scrolling is driving.
 * Speed comes from how fast you scroll, distance from how far down the page you are.
 * It shows while you scroll and fades out shortly after you stop.
 * Desktop only, decorative, and still for reduced motion.
 */
export function ScrollHud() {
  const root = useRef<HTMLDivElement>(null)
  const kmh = useRef<HTMLSpanElement>(null)
  const gear = useRef<HTMLSpanElement>(null)
  const dist = useRef<HTMLSpanElement>(null)
  const bars = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const el = root.current
    if (!el || !window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const stop = listenScrollSpeed()
    let raf = 0
    let idleSince = 0
    let lastKmh = -1
    let lastLit = -1
    let lastDist = ""
    const frame = () => {
      const v = Math.abs(scrollSpeed())
      const speed = reduce ? 0 : Math.min(340, Math.round(v / 18))
      // Only on screen while you drive, and a moment after you stop.
      const now = performance.now()
      if (speed > 0) idleSince = now
      const on = window.scrollY > 40 && now - idleSince < 1400
      el.classList.toggle("is-on", on)
      if (speed !== lastKmh) {
        lastKmh = speed
        kmh.current!.textContent = String(speed).padStart(3, "0")
        const g = GEARS.filter((t) => speed >= t).length
        gear.current!.textContent = g === 0 ? "N" : String(g)
        const lit = Math.round((speed / 340) * SEGMENTS)
        if (lit !== lastLit) {
          lastLit = lit
          bars.current.forEach((b, i) => b.classList.toggle("is-lit", i < lit))
        }
        el.classList.toggle("is-fast", speed > 200)
      }
      // 1 px of page is 1 dm of road. Only touch the DOM when the number changes.
      const d = (window.scrollY / 10000).toFixed(2)
      if (d !== lastDist) {
        lastDist = d
        dist.current!.textContent = d
      }
      // Sleep once hidden; the next scroll wakes the loop again.
      raf = on || speed > 0 ? requestAnimationFrame(frame) : 0
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    window.addEventListener("scroll", wake, { passive: true })
    return () => {
      window.removeEventListener("scroll", wake)
      cancelAnimationFrame(raf)
      stop()
    }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="hud">
      <div className="hud-bars">
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <span
            key={i}
            ref={(n) => {
              if (n) bars.current[i] = n
            }}
            style={{ height: `${30 + i * 5.5}%` }}
          />
        ))}
      </div>
      <div className="hud-read">
        <span className="hud-speed">
          <span ref={kmh}>000</span>
          <small>km/h</small>
        </span>
        <span className="hud-meta">
          Gear <span ref={gear}>N</span>
          <span className="hud-sep" />
          <span ref={dist}>0.00</span> km
        </span>
      </div>
    </div>
  )
}
