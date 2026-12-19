"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { HoloCard } from "@/components/holo-card"
import type { Certification } from "@/content/site"

gsap.registerPlugin(ScrollTrigger)

/**
 * The two Microsoft certifications as a scroll moment.
 * Desktop: the section pins, "Azure AI" fills the back wall, and the cards
 * swing in from either side and land face up. Phones and reduced motion: the grid.
 */
export function MicrosoftMoment({ certs }: { certs: Certification[] }) {
  const section = useRef<HTMLElement>(null)
  const word = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-ms-card]", section.current)
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      })
      tl.fromTo(word.current, { scale: 1.25, opacity: 0.9 }, { scale: 0.9, opacity: 0.35, duration: 1 }, 0)
      cards.forEach((card, i) => {
        const side = i % 2 ? 1 : -1
        tl.fromTo(
          card,
          { xPercent: side * 95, rotateY: side * -70, rotateZ: side * 8, z: -300, opacity: 0 },
          { xPercent: 0, rotateY: 0, rotateZ: 0, z: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
          0.1 + i * 0.12,
        )
      })
      tl.to({}, { duration: 0.15 })
      return () => tl.kill()
    })
    // Phones: the cards are taller than the screen together, so each swings in on its own.
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-ms-card]", section.current)
      const tweens = cards.map((card, i) => {
        const side = i % 2 ? 1 : -1
        return gsap.fromTo(
          card,
          { xPercent: side * 70, rotateY: side * -50, rotateZ: side * 6, opacity: 0 },
          {
            xPercent: 0,
            rotateY: 0,
            rotateZ: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 96%", end: "top 50%", scrub: 0.6 },
          },
        )
      })
      return () => tweens.forEach((t) => t.kill())
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="relative isolate overflow-clip lg:flex lg:h-svh lg:flex-col lg:justify-center" aria-labelledby="ms">
      <p
        ref={word}
        aria-hidden="true"
        className="ms-word display pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap lg:block"
      >
        Azure AI
      </p>
      <div className="shell py-20 lg:py-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="ms" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
            Microsoft Certified
          </h2>
          <p data-reveal className="max-w-sm text-[0.95rem] text-dim">
            Associate certifications are renewed every year with a free online assessment.
          </p>
        </div>
        <div className="mt-10 grid gap-6 [perspective:1400px] lg:grid-cols-2">
          {certs.map((c) => (
            <div key={c.credentialId} data-ms-card className="min-w-0 [transform-style:preserve-3d]">
              <HoloCard cert={c} showSkills />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
