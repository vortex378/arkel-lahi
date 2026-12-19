"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

/**
 * Hover a live site row and a screenshot of that site floats beside the pointer,
 * leaning into the direction you move. Mouse only; phones get thumbnails in the rows.
 */
export function SitePreview() {
  const box = useRef<HTMLDivElement>(null)
  const imgA = useRef<HTMLImageElement>(null)
  const imgB = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const d = reduce ? 0 : 0.7
    const xTo = gsap.quickTo(el, "x", { duration: d, ease: "power3.out" })
    const yTo = gsap.quickTo(el, "y", { duration: d, ease: "power3.out" })
    const rTo = gsap.quickTo(el, "rotate", { duration: reduce ? 0 : 0.9, ease: "power3.out" })
    let front = imgA.current!
    let back = imgB.current!
    let current: string | null = null
    let lastX = 0
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 })

    const show = (src: string | null, accent?: string) => {
      if (src === current) return
      current = src
      if (!src) {
        gsap.to(el, { scale: 0.6, opacity: 0, duration: reduce ? 0 : 0.35, ease: "power2.in", overwrite: "auto" })
        return
      }
      if (accent) el.style.setProperty("--accent", accent)
      // Cross-fade: load the new shot behind, then bring it forward.
      back.src = src
      gsap.fromTo(back, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: reduce ? 0 : 0.5, ease: "power2.out" })
      gsap.to(front, { opacity: 0, duration: reduce ? 0 : 0.4 })
      back.style.zIndex = "2"
      front.style.zIndex = "1"
      ;[front, back] = [back, front]
      gsap.to(el, { scale: 1, opacity: 1, duration: reduce ? 0 : 0.55, ease: "back.out(1.4)", overwrite: "auto" })
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const row = (e.target as Element | null)?.closest?.<HTMLElement>("[data-shot]")
      // Sit to the right of the pointer, clear of its label, and lean with the movement.
      xTo(e.clientX + el.offsetWidth / 2 + 64)
      yTo(e.clientY - 40)
      rTo(gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
      show(row?.dataset.shot ?? null, row?.dataset.accent)
    }
    const hide = () => show(null)
    document.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("scroll", hide, { passive: true })
    document.documentElement.addEventListener("pointerleave", hide)
    return () => {
      document.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", hide)
      document.documentElement.removeEventListener("pointerleave", hide)
    }
  }, [])

  return (
    <div ref={box} aria-hidden="true" className="site-preview">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgA} alt="" className="site-preview-img" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgB} alt="" className="site-preview-img" />
    </div>
  )
}
