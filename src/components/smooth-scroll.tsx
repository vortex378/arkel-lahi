"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
// Phones resize the viewport as the address bar slides; re-measuring then causes jumps.
ScrollTrigger.config({ ignoreMobileResize: true })

let lenis: Lenis | null = null

export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -110 } })
    lenis.on("scroll", ScrollTrigger.update)
    const tick = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    }
  }, [])

  // On a new page: honour #anchors, otherwise start at the top.
  useEffect(() => {
    const hash = window.location.hash
    const target = hash ? document.querySelector<HTMLElement>(hash) : null
    if (target) {
      requestAnimationFrame(() => {
        if (lenis) lenis.scrollTo(target, { offset: -110, duration: 1.2 })
        else target.scrollIntoView()
      })
    } else {
      lenis?.scrollTo(0, { immediate: true })
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
