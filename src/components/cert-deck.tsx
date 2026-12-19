"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { Certification } from "@/content/site"
import { introDelay } from "@/lib/intro"

gsap.registerPlugin(ScrollTrigger)

const issuerTint: Record<Certification["issuer"], string> = {
  Microsoft: "76 141 255",
  HackerRank: "60 227 138",
  Udemy: "164 116 255",
  "Tirana Center of Technology": "88 230 255",
}

/**
 * Every certificate as a playing card, fanned out in the hero.
 * The fan deals open on load and opens wider as you scroll away.
 * Decorative: the real, linked list is further down the page.
 */
export function CertDeck({ certs }: { certs: Certification[] }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-deck-card]", root.current)
    const mid = (cards.length - 1) / 2
    const mm = gsap.matchMedia()
    mm.add(
      { wide: "(min-width: 768px)", narrow: "(max-width: 767px)", reduce: "(prefers-reduced-motion: reduce)" },
      (ctx) => {
        const { wide, reduce } = ctx.conditions as { wide: boolean; reduce: boolean }
        const spread = wide ? 4.3 : 4.6
        const angle = (i: number, k = 1) => (i - mid) * spread * k
        if (reduce) {
          cards.forEach((c, i) => gsap.set(c, { rotate: angle(i) }))
          return
        }
        const deal = gsap.fromTo(
          cards,
          { rotate: 0, y: 60, opacity: 0 },
          { rotate: (i) => angle(i), y: 0, opacity: 1, duration: 1.4, ease: "expo.out", stagger: 0.035, delay: 0.25 + introDelay() },
        )
        const open = gsap.to(cards, {
          rotate: (i) => angle(i, 1.3),
          y: (i) => -Math.abs(i - mid) * 3,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 30%", end: "bottom top", scrub: 0.6 },
          immediateRender: false,
        })
        return () => {
          deal.kill()
          open.kill()
        }
      },
    )
    return () => mm.revert()
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="deck relative mx-auto h-[20rem] w-full max-w-[38rem] md:h-[32rem]">
      {certs.map((c, i) => (
        <div
          key={`${c.issuer}-${c.name}`}
          data-deck-card
          className="deck-card absolute left-1/2"
          style={{ "--tint": issuerTint[c.issuer], zIndex: i } as CSSProperties}
        >
          <div className="deck-face">
            <span className="text-[0.7rem] font-[600] text-[rgb(238_241_251/0.7)] md:text-[0.78rem]">{c.issuer}</span>
            <span className="deck-mark" />
            <span className="mt-auto text-[0.82rem] font-[700] leading-tight text-white [font-stretch:110%] md:text-[1rem]">{c.name}</span>
            {c.issued && <span className="mt-1 text-[0.66rem] text-[rgb(238_241_251/0.6)] md:text-[0.74rem]">{c.issued}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}
