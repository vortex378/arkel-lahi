"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { afterIdleMotion } from "@/lib/motion"


// Desktop: the section pins and the track glides sideways as you scroll.
// Phones and reduced motion: a native swipeable row with snap points.
export function HorizontalGallery({ header, children }: { header: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  // Scroll setup waits for an idle moment after load; the section reads fine without it.
  useEffect(
    () =>
      afterIdleMotion(({ gsap }) => {
        const mm = gsap.matchMedia()
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const el = track.current!
          const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)
          const tween = gsap.to(el, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
              },
            },
          })
          return () => tween.kill()
        })
        return () => mm.revert()
      }),
    [],
  )

  return (
    <section ref={section} className="relative overflow-hidden py-16 md:py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="shell mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-12">{header}</div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-6 [scrollbar-width:none] lg:w-max lg:snap-none lg:gap-7 lg:overflow-visible lg:pb-0 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))] lg:pr-[12vw] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="shell mt-10 hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-[rgb(140_165_255/0.14)]">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-[linear-gradient(90deg,#58e6ff,#8b6cff)] shadow-[0_0_10px_rgb(88_230_255/0.9)]" />
        </div>
      </div>
    </section>
  )
}
