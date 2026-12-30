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
 *  data-words            each word lights up from dim to full as the text scrolls through the view
 *  data-x-scrub="-12"    slides sideways by that many percent as it scrolls past (for big type rows);
 *                        add data-x-scrub-md to keep it still on phones
 *  data-rise             tips up from the floor in 3D as it scrolls into view (cards)
 *  data-hero-out="-20"   hero content drifts by that many percent and fades as the hero scrolls away
 *  data-mark             giant wordmark whose letters rise one by one as it comes into view
 *  data-track            a timeline whose rail fills with the scroll and lights each step
 *
 * Everything animates transform and opacity only, so motion stays on the GPU.
 */
export function MotionManager() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const splits: SplitText[] = []
    let disposed = false
    const near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          near.unobserve(e.target)
          ctx.add(() => splitHeading(e.target as HTMLElement))
        }
      },
      { rootMargin: "60% 0px" },
    )
    let splitHeading: (el: HTMLElement) => void = () => {}

    const ctx = gsap.context(() => {
      if (reduce) {
        document.querySelectorAll("[data-split],[data-reveal],[data-words]").forEach((el) => el.classList.add("is-in"))
        return
      }

      // Headlines. Splitting into lines measures layout, so each heading is split only when it comes
      // within a screen of view rather than all at once when this script loads.
      splitHeading = (el: HTMLElement) => {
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
      }
      document.fonts.ready.then(() => {
        if (disposed) return
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          if (el.dataset.split === "now") ctx.add(() => splitHeading(el))
          else near.observe(el)
        })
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

      // Words that light up with the scroll (read-along text)
      document.fonts.ready.then(() => {
        document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", wordsClass: "lit-word" })
          splits.push(split)
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.6 },
            },
          )
        })
        ScrollTrigger.refresh()
      })

      // Big type rows that drift sideways with the scroll
      document.querySelectorAll<HTMLElement>("[data-x-scrub]").forEach((el) => {
        // data-x-scrub-md: wraps on phones, so it only drifts from tablet width up.
        if (el.hasAttribute("data-x-scrub-md") && window.innerWidth < 768) return
        const amount = Number(el.dataset.xScrub ?? -10)
        gsap.fromTo(
          el,
          { xPercent: amount * -0.5 },
          {
            xPercent: amount * 0.5,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        )
      })

      // Cards that tip up out of the floor
      document.querySelectorAll<HTMLElement>("[data-rise]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { rotateX: -38, y: 90, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 100%" },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: `top ${98 - (i % 4) * 2}%`, end: "top 62%", scrub: 0.6 },
          },
        )
      })

      // Timelines: the rail fills with the scroll and each step lights up as the fill reaches it
      document.querySelectorAll<HTMLElement>("[data-track]").forEach((track) => {
        track.classList.add("track-live")
        const fill = track.querySelector("[data-track-fill]")
        const items = Array.from(track.querySelectorAll<HTMLElement>("[data-track-item]"))
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: track, start: "top 62%", end: "bottom 62%", scrub: 0.4 } },
          )
        }
        items.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 62%",
            onEnter: () => item.classList.add("is-lit"),
            onLeaveBack: () => item.classList.remove("is-lit"),
          })
        })
      })

      // Hero content that drifts and fades as the hero leaves the screen
      document.querySelectorAll<HTMLElement>("[data-hero-out]").forEach((el) => {
        // On phones the hero is one tall column, so fading it reads as washed out.
        if (window.innerWidth < 768) return
        const section = el.closest("section") ?? el
        gsap.to(el, {
          yPercent: Number(el.dataset.heroOut || -18),
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        })
      })

      // Giant wordmark: letters rise in turn as it comes up from the bottom of the page
      document.fonts.ready.then(() => {
        document.querySelectorAll<HTMLElement>("[data-mark]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars", charsClass: "mark-char" })
          splits.push(split)
          gsap.fromTo(
            split.chars,
            { yPercent: 105 },
            {
              yPercent: 0,
              ease: "none",
              stagger: 0.06,
              scrollTrigger: { trigger: el, start: "top bottom", end: "max", scrub: 0.5 },
            },
          )
        })
        ScrollTrigger.refresh()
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
      disposed = true
      near.disconnect()
      play.disconnect()
      splits.forEach((s) => s.revert())
      ctx.revert()
    }
  }, [pathname])

  return null
}
