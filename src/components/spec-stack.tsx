"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export type StackItem = { title: string; body: string; icon: ReactNode; tint: string }

/**
 * Cards that stack as you scroll: each one sticks below the last,
 * and the ones underneath sink back and dim, like a deck being dealt.
 */
export function SpecStack({ items }: { items: StackItem[] }) {
  const root = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", root.current)
      const tweens = cards.slice(0, -1).map((card, i) =>
        gsap.to(card.firstElementChild, {
          scale: 0.9 + i * 0.03,
          filter: "brightness(0.55)",
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 92%", end: "top 30%", scrub: 0.5 },
        }),
      )
      return () => tweens.forEach((t) => t.kill())
    })
    return () => mm.revert()
  }, [])

  return (
    <ol ref={root} className="relative grid gap-6 pb-[6vh]">
      {items.map((s, i) => (
        <li
          key={s.title}
          data-stack-card
          className="sticky"
          style={{ top: `calc(clamp(6rem, 14svh, 9rem) + ${i * 1.4}rem)` }}
        >
          <article
            className="spec-card relative origin-top overflow-hidden rounded-[1.75rem] p-8 md:p-11"
            style={{ "--tint": s.tint } as CSSProperties}
          >
            <span aria-hidden="true" className="spec-card-glow" />
            <div className="relative flex items-start justify-between gap-6">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white">
                {s.icon}
              </span>
              <span className="font-mono text-[0.85rem] text-[rgb(238_241_251/0.55)]">
                {i + 1} of {items.length}
              </span>
            </div>
            <h3 className="display relative mt-14 text-[clamp(2.4rem,5vw,4.2rem)]">{s.title}</h3>
            <p className="relative mt-4 max-w-md text-[1.08rem] leading-relaxed text-[rgb(238_241_251/0.78)]">{s.body}</p>
          </article>
        </li>
      ))}
    </ol>
  )
}
