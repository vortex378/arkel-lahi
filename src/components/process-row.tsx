"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { glow } from "@/lib/glow"

gsap.registerPlugin(ScrollTrigger)

type Step = { title: string; body: string }

/**
 * The studio's four steps on one line that fills as you scroll.
 * Desktop: the section holds still while the line runs from Talk to Launch,
 * lighting each step as it arrives. Phones: the line fills without holding.
 */
export function ProcessRow({ steps }: { steps: Step[] }) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const rail = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const list = track.current!
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"))
    const light = (p: number) =>
      items.forEach((item, i) => item.classList.toggle("is-lit", p >= (i / Math.max(1, items.length - 1)) * 0.92 + 0.02))
    const mm = gsap.matchMedia()
    mm.add(
      { desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)", phone: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)" },
      (ctx) => {
        list.classList.add("track-live")
        const { desktop } = ctx.conditions as { desktop: boolean }
        const tween = gsap.fromTo(
          [fill.current, rail.current],
          { scaleX: 0, scaleY: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: desktop
              ? { trigger: section.current, start: "center center", end: "+=90%", pin: true, scrub: 0.4, anticipatePin: 1, onUpdate: (st) => light(st.progress) }
              : { trigger: list, start: "top 80%", end: "bottom 45%", scrub: 0.4, onUpdate: (st) => light(st.progress) },
          },
        )
        return () => {
          tween.kill()
          list.classList.remove("track-live")
        }
      },
    )
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="relative isolate overflow-hidden border-y border-[rgb(140_165_255/0.12)] bg-[rgb(6_10_23/0.6)]" aria-labelledby="process">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -top-[7.5rem] -z-10 h-[35rem] w-[75rem] -translate-x-1/2" style={{ background: glow("76 141 255", 0.16) }} />
      <div className="shell py-24 md:py-32">
        <h2 id="process" data-split className="heading text-[clamp(2.4rem,5vw,4.2rem)]">
          How it works
        </h2>
        <ol ref={track} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-[rgb(140_165_255/0.2)] md:block" />
          {/* Phones: the same line, running down the left */}
          <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px bg-[rgb(140_165_255/0.2)] md:hidden" />
          <span
            ref={rail}
            aria-hidden="true"
            className="absolute bottom-7 left-7 top-7 w-px origin-top bg-[linear-gradient(180deg,#58e6ff,#8b6cff)] shadow-[0_0_14px_rgb(88_230_255/0.8)] md:hidden"
          />
          <span
            ref={fill}
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-[linear-gradient(90deg,#58e6ff,#8b6cff)] shadow-[0_0_14px_rgb(88_230_255/0.8)] md:block"
          />
          {steps.map((step, i) => (
            <li key={step.title} data-step className="step relative pl-20 md:pl-0">
              <span className="step-num absolute left-0 top-0 flex h-14 w-14 md:relative items-center justify-center rounded-full border border-[rgb(88_230_255/0.45)] bg-void text-xl font-[800] text-cyan shadow-[0_0_30px_-6px_rgb(88_230_255/0.8)] [font-stretch:115%]">
                {i + 1}
              </span>
              <h3 className="heading pt-3 text-[1.6rem] md:mt-6 md:pt-0">{step.title}</h3>
              <p className="mt-3 text-mist">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
