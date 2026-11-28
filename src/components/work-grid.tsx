"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Flip } from "gsap/Flip"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { Project, ProjectCategory } from "@/content/site"
import { ProjectCard } from "@/components/project-card"

gsap.registerPlugin(Flip, ScrollTrigger)

type Filter = "All" | ProjectCategory
const filters: Filter[] = ["All", "Product", "Backend", "Security", "Client"]

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All")
  const grid = useRef<HTMLUListElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)

  const choose = (f: Filter) => {
    if (f === active) return
    // Once someone filters, every card should simply be visible: no scroll reveal.
    grid.current?.querySelectorAll<HTMLElement>("[data-card]").forEach((el) => {
      el.classList.add("is-in")
      gsap.set(el, { opacity: 1 })
    })
    if (grid.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"))
    }
    setActive(f)
  }

  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.7,
      ease: "expo.out",
      absolute: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.6, ease: "expo.out" }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh(),
    })
    flipState.current = null
  }, [active])

  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length)

  return (
    <>
      <div data-reveal role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f === active
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => choose(f)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.95rem] font-[580] transition-all duration-500 ease-[var(--ease-out-expo)] ${
                on
                  ? "border-transparent bg-white text-void shadow-[0_0_30px_-4px_rgb(255_255_255/0.6)]"
                  : "border-[rgb(140_165_255/0.2)] bg-[rgb(255_255_255/0.03)] text-mist hover:border-[rgb(88_230_255/0.5)] hover:text-white"
              }`}
            >
              {f}
              <span className={`text-[0.8rem] ${on ? "text-void/60" : "text-dim"}`}>{count(f)}</span>
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {count(active)} {count(active) === 1 ? "project" : "projects"}
      </p>
      <ul ref={grid} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p) => {
          const shown = active === "All" || p.category === active
          return (
            <li key={p.slug} data-card data-flip-id={p.slug} data-reveal className={`min-w-0 ${shown ? "" : "hidden"}`}>
              <ProjectCard project={p} />
            </li>
          )
        })}
      </ul>
    </>
  )
}
