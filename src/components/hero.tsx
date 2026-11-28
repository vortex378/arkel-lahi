"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { terrain } from "@/lib/contours"
import { person } from "@/content/site"

gsap.registerPlugin(ScrollTrigger)

const W = 1440
const H = 900

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const contours = useMemo(() => terrain(W, H), [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<SVGPathElement>("[data-contour]")
      if (reduce) return

      // One orchestrated moment: the map surveys itself in, the name settles to full width.
      lines.forEach((p) => {
        const len = p.getTotalLength()
        p.style.strokeDasharray = `${len}`
        p.style.strokeDashoffset = `${len}`
      })
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.to(lines, { strokeDashoffset: 0, duration: 2.2, stagger: { each: 0.035, from: "center" }, ease: "power2.inOut" }, 0)
        .fromTo("[data-name]", { fontStretch: "62%", opacity: 0 }, { fontStretch: "125%", opacity: 1, duration: 1.4 }, 0.25)
        .fromTo("[data-marker]", { scale: 0, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.6, ease: "back.out(2.2)" }, 1.5)
        .fromTo("[data-hero-copy]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.0)

      // On scroll the name compresses from extra-wide to condensed while the terrain drifts.
      gsap.to("[data-name]", {
        fontStretch: "70%",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      })
      gsap.to("[data-terrain]", {
        yPercent: 12,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-name">
      <svg
        data-terrain
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        aria-hidden="true"
      >
        {contours.map((c, i) => (
          <path
            key={i}
            data-contour
            d={c.d}
            fill="none"
            stroke="var(--color-contour)"
            strokeWidth={c.index ? 2.2 : 1}
            strokeOpacity={c.index ? 0.95 : 0.7}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <g data-marker transform={`translate(${W * 0.72} ${H * 0.42})`}>
          <path d="M0,-34 L13,-6 L-13,-6 Z" fill="var(--color-signal)" />
          <circle r="4.5" fill="var(--color-ink)" />
        </g>
      </svg>

      <div className="shell flex flex-1 flex-col justify-end pb-[clamp(2.5rem,7vh,5rem)] pt-36">
        <p data-hero-copy className="legend mb-6">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M7,0 L14,13 L0,13 Z" fill="var(--color-signal)" />
          </svg>
          {person.location}, {person.coordinates}
        </p>

        <h1 id="hero-name" data-name className="type-display text-[clamp(3.6rem,13.5vw,13rem)] whitespace-nowrap">
          {person.name}
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p data-hero-copy className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug font-[480] measure">
            {person.rank} specializing in cyber, networks and AI intelligence. Full-stack developer, Microsoft
            Certified in Azure AI.
          </p>
          <div data-hero-copy className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/contact#hire" className="btn-signal">
              Hire me
            </Link>
            <Link href="/studio" className="btn-line">
              Start a project
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
