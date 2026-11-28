"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"

/**
 * Pointer-driven light and depth:
 *  .spot           border + surface glow follow the pointer
 *  data-magnetic   element leans toward the pointer and springs back
 *  data-tilt       3D tilt with a holographic sheen (sets --hx/--hy)
 */
export function Interactions() {
  const pathname = usePathname()

  // Spotlight: one listener for the whole page, at most one style write per frame.
  useEffect(() => {
    let raf = 0
    let last: PointerEvent | null = null
    const apply = () => {
      raf = 0
      const e = last
      if (!e || e.pointerType !== "mouse") return
      const card = (e.target as Element | null)?.closest?.(".spot") as HTMLElement | null
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`)
      card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`)
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!raf) raf = requestAnimationFrame(apply)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      document.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return
    const cleanups: (() => void)[] = []

    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.35)
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" })
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * strength)
        yTo((e.clientY - (r.top + r.height / 2)) * strength)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerleave", leave)
      cleanups.push(() => {
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerleave", leave)
        gsap.set(el, { clearProps: "transform" })
      })
    })

    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      const max = Number(el.dataset.tilt || 9)
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3.out" })
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3.out" })
      gsap.set(el, { transformPerspective: 900 })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        ry((px - 0.5) * max * 2)
        rx((0.5 - py) * max * 2)
        el.style.setProperty("--hx", `${px * 100}%`)
        el.style.setProperty("--hy", `${py * 100}%`)
        el.style.setProperty("--ha", "1")
      }
      const leave = () => {
        rx(0)
        ry(0)
        el.style.setProperty("--ha", "0")
      }
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerleave", leave)
      cleanups.push(() => {
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerleave", leave)
        gsap.set(el, { clearProps: "transform" })
      })
    })

    return () => cleanups.forEach((c) => c())
  }, [pathname])

  return null
}
