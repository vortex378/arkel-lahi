"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

// A glowing dot and a trailing ring. The ring swells over anything clickable and
// shows a label for elements with data-cursor="View". Mouse and trackpad only.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce || !dot.current || !ring.current) return
    document.documentElement.classList.add("has-cursor")

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" })
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" })
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3.out" })
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3.out" })
    let shown = false

    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 })
        shown = true
      }
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const target = (e.target as Element | null)?.closest?.("a, button, [role=button], input, textarea, label, [data-cursor]") as HTMLElement | null
      const text = target?.dataset.cursor ?? ""
      const isField = !!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ring.current!.dataset.state = !target ? "idle" : text ? "label" : isField ? "field" : "hover"
      if (label.current) label.current.textContent = text
    }
    const leave = () => {
      gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 })
      shown = false
    }
    const down = () => gsap.to(ring.current, { scale: 0.82, duration: 0.15 })
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "elastic.out(1,0.5)" })

    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", leave)
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", leave)
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden [.has-cursor_&]:block">
      <div
        ref={dot}
        className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white opacity-0 shadow-[0_0_12px_2px_rgb(88_230_255/0.9)]"
      />
      <div
        ref={ring}
        data-state="idle"
        className="group/ring absolute left-0 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan/50 opacity-0 transition-[width,height,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] data-[state=hover]:h-14 data-[state=hover]:w-14 data-[state=hover]:border-cyan/80 data-[state=hover]:bg-cyan/10 data-[state=label]:h-24 data-[state=label]:w-24 data-[state=label]:border-transparent data-[state=label]:bg-[linear-gradient(135deg,rgb(88_230_255/0.95),rgb(139_108_255/0.95))] data-[state=label]:shadow-[0_0_50px_rgb(76_141_255/0.7)] data-[state=field]:h-7 data-[state=field]:w-1 data-[state=field]:rounded-sm"
      >
        <span ref={label} className="text-[0.8rem] font-[700] text-void opacity-0 transition-opacity duration-300 group-data-[state=label]/ring:opacity-100" />
      </div>
    </div>
  )
}
