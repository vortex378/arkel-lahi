"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { game } from "@/content/site"
import { IntroPlayer, PlayGlyph, openIntro } from "@/components/intro-player"
import { LoopVideo } from "@/components/loop-video"

gsap.registerPlugin(ScrollTrigger)

/**
 * The night half of the page.
 * Desktop: the section pins, a small window onto the game opens to full screen
 * while the word "Nightshift" splits around it, then the copy arrives.
 * Phones and reduced motion: the same pieces, stacked, with no pin.
 */
export function NightshiftChapter() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const left = useRef<HTMLSpanElement>(null)
  const right = useRef<HTMLSpanElement>(null)
  const copy = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      })
      tl.fromTo(
        frame.current,
        { clipPath: "inset(23% 32% 23% 32% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" },
        0,
      )
        .fromTo(left.current, { xPercent: 0, opacity: 1 }, { xPercent: -70, opacity: 0, duration: 0.75, ease: "power1.in" }, 0)
        .fromTo(right.current, { xPercent: 0, opacity: 1 }, { xPercent: 70, opacity: 0, duration: 0.75, ease: "power1.in" }, 0)
        .fromTo(glowRef.current, { scale: 0.55, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 1 }, 0)
        .fromTo(copy.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }, 0.78)
        .to({}, { duration: 0.25 })
      return () => tl.kill()
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="nightshift relative isolate overflow-hidden lg:h-svh" aria-labelledby="nightshift-title">
      {/* Phones: title first, then the window onto the game. */}
      <div ref={glowRef} aria-hidden="true" className="ns-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[80svh] w-[90vw] -translate-x-1/2 -translate-y-1/2 lg:block" />

      <div className="shell relative pt-24 lg:hidden">
        <p className="text-[0.95rem] font-[600] text-[#ff5c98]">{game.name}, in development</p>
      </div>

      <div className="shell mt-6 lg:absolute lg:inset-0 lg:mt-0 lg:max-w-none lg:px-0">
        <div
          ref={frame}
          className="ns-frame group relative aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-black lg:h-full lg:w-full lg:rounded-none lg:aspect-auto"
        >
          <LoopVideo src={game.loop.src} poster={game.loop.poster} className="absolute inset-0 h-full w-full object-cover" />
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
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center lg:flex">
        <span ref={left} className="ns-word">
          Night
        </span>
        <span ref={right} className="ns-word">
          shift
        </span>
      </div>

      <div
        ref={copy}
        className="shell relative z-20 pb-24 pt-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-[clamp(3rem,8svh,6rem)] lg:pt-0"
      >
        <div className="max-w-[44rem] lg:pointer-events-auto">
          <h2 id="nightshift-title" className="display text-[clamp(2.4rem,5.4vw,5rem)] text-white">
            After dark, I build a racing game.
          </h2>
          <p className="mt-5 max-w-[36rem] text-[clamp(1.05rem,1.4vw,1.22rem)] leading-relaxed text-[rgb(238_241_251/0.82)]">
            {game.name} is a street racer for phones, made in Albania to take on Asphalt Legends and Need for Speed. As its
            game developer, I design, code and playtest it myself.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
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
