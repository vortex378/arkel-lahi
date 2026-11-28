"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

/**
 * Page-wide motion, driven by data attributes so pages stay server components:
 *  data-split            headline lines rise out of a mask when scrolled into view
 *  data-split="now"      same, but plays on load (hero headlines)
 *  data-reveal           block fades and rises (siblings are staggered)
 *  data-scramble         text decodes from random glyphs when it enters
 *  data-parallax="0.15"  drifts against the scroll by that fraction
 *  data-draw             SVG strokes draw in when the element enters
 *  data-play             CSS animations inside pause while the element is off screen
 *
 * Everything animates transform and opacity only, so motion stays on the GPU.
 */
export function MotionManager() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const splits: SplitText[] = []

    const ctx = gsap.context(() => {
      if (reduce) {
        document.querySelectorAll("[data-split],[data-reveal]").forEach((el) => el.classList.add("is-in"))
        return
      }

      // Headlines
      document.fonts.ready.then(() => {
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          const now = el.dataset.split === "now"
          const delay = Number(el.dataset.delay ?? 0)
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              el.classList.add("is-in")
              return gsap.from(self.lines, {
                yPercent: 115,
                rotate: 2.5,
                transformOrigin: "0% 100%",
                duration: 1.25,
                ease: "expo.out",
                stagger: 0.09,
                delay,
                scrollTrigger: now ? undefined : { trigger: el, start: "top 88%", once: true },
              })
            },
          })
          splits.push(split)
        })
        ScrollTrigger.refresh()
      })

      // Blocks
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => {
          els.forEach((el) => el.classList.add("is-in"))
          gsap.fromTo(
            els,
            { opacity: 0, y: 42 },
            { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, force3D: true, clearProps: "transform" },
          )
        },
      })

      // Decoding text
      document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
        const text = el.textContent ?? ""
        gsap.to(el, {
          duration: 1.6,
          scrambleText: { text, chars: "01<>/\\#$%&*+=ABCDEFGHJKLMNPQRSTUVWXYZ", speed: 0.5, revealDelay: 0.25 },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        })
      })

      // Parallax
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax ?? 0.15)
        gsap.to(el, {
          yPercent: amount * -100,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        })
      })

      // SVG line drawing
      document.querySelectorAll<SVGElement>("[data-draw]").forEach((svg) => {
        const paths = svg.querySelectorAll<SVGGeometryElement>("path, line, polyline, circle, rect")
        paths.forEach((p) => {
          const len = p.getTotalLength?.() ?? 0
          if (!len) return
          p.style.strokeDasharray = `${len}`
          p.style.strokeDashoffset = `${len}`
        })
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
          stagger: 0.06,
          scrollTrigger: { trigger: svg, start: "top 85%", once: true },
        })
      })
    })

    // Pause looping CSS animations that are off screen, so scrolling only pays for what you see.
    const play = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute("data-paused")
          else e.target.setAttribute("data-paused", "")
        }
      },
      { rootMargin: "160px 0px" },
    )
    document.querySelectorAll("[data-play]").forEach((el) => play.observe(el))

    root.classList.add("motion-ready")
    return () => {
      play.disconnect()
      splits.forEach((s) => s.revert())
      ctx.revert()
    }
  }, [pathname])

  return null
}
