"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { afterIdleMotion } from "@/lib/motion"
import { game } from "@/content/site"
import { IntroPlayer, PlayGlyph, openIntro } from "@/components/intro-player"
import { SpeedVideo } from "@/components/speed-video"


/**
 * The night half of the page, on every screen size.
 * The section pins, a small window onto the game opens to full screen while the
 * word "Nightshift" splits around it (sideways on desktop, up and down on phones),
 * then the copy arrives. Reduced motion: the finished, full-screen state.
 */
export function NightshiftChapter() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const left = useRef<HTMLSpanElement>(null)
  const right = useRef<HTMLSpanElement>(null)
  const copy = useRef<HTMLDivElement>(null)

  // Scroll setup waits for an idle moment after load; the section reads fine without it.
  useEffect(
    () =>
      afterIdleMotion(({ gsap }) => {
        const mm = gsap.matchMedia()
        mm.add(
          {
            wide: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            narrow: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          },
          (ctx) => {
            const { wide } = ctx.conditions as { wide: boolean }
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section.current,
                start: "top top",
                end: wide ? "+=170%" : "+=140%",
                pin: true,
                scrub: 0.7,
                anticipatePin: 1,
              },
            })
            const away = wide ? { a: { xPercent: -70 }, b: { xPercent: 70 } } : { a: { yPercent: -140 }, b: { yPercent: 140 } }
            tl.fromTo(
              frame.current,
              { clipPath: wide ? "inset(23% 32% 23% 32% round 28px)" : "inset(31% 7% 31% 7% round 22px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" },
              0,
            )
              .fromTo(left.current, { xPercent: 0, yPercent: 0, opacity: 1 }, { ...away.a, opacity: 0, duration: 0.75, ease: "power1.in" }, 0)
              .fromTo(right.current, { xPercent: 0, yPercent: 0, opacity: 1 }, { ...away.b, opacity: 0, duration: 0.75, ease: "power1.in" }, 0)
              .fromTo(glowRef.current, { scale: 0.55, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 1 }, 0)
              .fromTo(copy.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, 0.78)
              .to({}, { duration: 0.25 })
            return () => tl.kill()
          },
        )
        return () => mm.revert()
      }),
    [],
  )

  return (
    <section ref={section} className="nightshift relative isolate h-svh overflow-hidden" aria-labelledby="nightshift-title">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="ns-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80svh] w-[90vw] -translate-x-1/2 -translate-y-1/2"
      />

      <div ref={frame} className="ns-frame absolute inset-0 overflow-hidden bg-black">
        <SpeedVideo src={game.loop.src} poster={game.loop.poster} className="absolute inset-0" />
        <div aria-hidden="true" className="ns-scrim absolute inset-0" />
        {/* The whole window opens the intro for pointer users; keyboard users get the labelled button below. */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          data-cursor="Play intro"
          onClick={() => openIntro("nightshift-home")}
          className="absolute inset-0 cursor-pointer"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center lg:flex-row">
        <span ref={left} className="ns-word">
          Night
        </span>
        <span ref={right} className="ns-word">
          shift
        </span>
      </div>

      <div ref={copy} className="shell pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-[clamp(2.25rem,7svh,6rem)]">
        <div className="pointer-events-auto max-w-[44rem]">
          <h2 id="nightshift-title" className="display text-[clamp(2.3rem,5.4vw,5rem)] text-white">
            After dark, I build a racing game.
          </h2>
          <p className="mt-4 max-w-[36rem] text-[clamp(1rem,1.4vw,1.22rem)] leading-relaxed text-[rgb(238_241_251/0.85)] md:mt-5">
            {game.name} is a street racer for phones, made in Albania to take on Asphalt Legends and Need for Speed. As its
            game developer, I design, code and playtest it myself.
          </p>
          <div className="btn-pair mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
            <IntroPlayer
              id="nightshift-home"
              src={game.intro.src}
              poster={game.intro.poster}
              title={`${game.name} intro`}
              className="btn-night text-lg"
            >
              <PlayGlyph />
              Watch the intro
            </IntroPlayer>
            <Link href={`/${game.slug}`} data-magnetic="0.2" className="btn-ghost text-lg">
              About the game
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
