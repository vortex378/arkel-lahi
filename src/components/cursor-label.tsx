"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

/**
 * A round label that follows the pointer over anything marked data-cursor="Text",
 * so a click target says what it will do. Mouse only; the system cursor stays.
 */
export function CursorLabel() {
  const el = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = el.current
    if (!node || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dur = reduce ? 0 : 0.45
    const xTo = gsap.quickTo(node, "x", { duration: dur, ease: "power3.out" })
    const yTo = gsap.quickTo(node, "y", { duration: dur, ease: "power3.out" })
    let current: string | null = null

    const show = (label: string | null) => {
      if (label === current) return
      current = label
      if (label && text.current) text.current.textContent = label
      gsap.to(node, {
        scale: label ? 1 : 0,
        opacity: label ? 1 : 0,
        duration: reduce ? 0 : label ? 0.5 : 0.3,
        ease: label ? "back.out(1.7)" : "power2.in",
        overwrite: "auto",
      })
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      xTo(e.clientX)
      yTo(e.clientY)
      const target = (e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]")
      show(target?.dataset.cursor ?? null)
    }
    const onLeave = () => show(null)

    gsap.set(node, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })
    document.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("scroll", onLeave, { passive: true })
    return () => {
      document.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("scroll", onLeave)
    }
  }, [])

  return (
    <div ref={el} aria-hidden="true" className="cursor-label">
      <span ref={text} />
    </div>
  )
}
