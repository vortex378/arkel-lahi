"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Arrow } from "@/components/project-card"
import { award } from "@/content/site"

gsap.registerPlugin(ScrollTrigger)

/**
 * The award as a scroll moment.
 * The section pins, "3rd" starts huge in the middle of the screen and settles
 * into place as you scroll, then the story arrives beside it (below it on phones).
 * Reduced motion: the finished layout.
 */
export function AwardMoment({ headingId = "award" }: { headingId?: string }) {
  const section = useRef<HTMLElement>(null)
  const num = useRef<HTMLParagraphElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const halo = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { wide } = ctx.conditions as { wide: boolean }
      const el = num.current!
      // Offset that puts the number in the centre of the section, from its final place.
      // Layout offsets ignore transforms, so this stays right after any refresh.
      const toCentre = () => {
        const s = section.current!
        return {
          x: s.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
          y: s.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
        }
      }
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: wide ? "+=130%" : "+=110%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      tl.fromTo(
        el,
        { x: () => toCentre().x, y: () => toCentre().y, scale: wide ? 2.4 : 1.7 },
        { x: 0, y: 0, scale: 1, duration: 1, ease: "power2.inOut" },
        0,
      )
        .fromTo(halo.current, { scale: 1.8, opacity: 1 }, { scale: 0.9, opacity: 0.55, duration: 1 }, 0)
        .fromTo(copy.current, wide ? { x: 80, opacity: 0 } : { y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 0.7)
        .to({}, { duration: 0.2 })
      return () => tl.kill()
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="relative isolate flex min-h-svh items-center overflow-hidden lg:h-svh" aria-labelledby={headingId}>
      <div
        ref={halo}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_122_69/0.2),rgb(139_108_255/0.1)_55%,transparent)]"
      />
      <div className="shell grid items-center gap-8 py-16 lg:grid-cols-[auto_1fr] lg:gap-20 lg:py-0">
        <p
          ref={num}
          aria-hidden="true"
          className="award-num display relative z-10 w-fit bg-[linear-gradient(160deg,#ffd2bf,#ff7a45_40%,#8b6cff)] bg-clip-text text-[clamp(8rem,22vw,17rem)] leading-[0.8] text-transparent will-change-transform"
        >
          3rd
        </p>
        <div ref={copy}>
          <p className="text-[0.95rem] font-[600] text-ember">Award, {award.date}</p>
          <h2 id={headingId} className="heading mt-5 text-[clamp(2rem,4vw,3.4rem)]">
            {award.title}
          </h2>
          <p className="mt-3 text-lg text-ink">{award.category}, SimSpace cyber range</p>
          <p className="mt-5 max-w-xl text-mist">{award.detail}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {award.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5 text-[0.95rem]">
                  {s.label}
                  <Arrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
