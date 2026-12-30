import Link from "next/link"
import { ViewTransition, type CSSProperties } from "react"
import type { Project } from "@/content/site"
import { ProjectVisual } from "@/components/project-visuals"
import { LazyProjectVisual } from "@/components/lazy-visual"

export const rgbOf = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// A project tile. Its preview morphs into the case-study hero on click.
// `lazyVisual` draws the illustration only when the card's section comes near (used on the home page).
export function ProjectCard({ project, className = "", lazyVisual = false }: { project: Project; className?: string; lazyVisual?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="View"
      className={`spot group block p-2.5 ${className}`}
      style={{ "--spot-color": rgbOf(project.accent) } as CSSProperties}
    >
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <div className="relative aspect-[640/420] overflow-hidden rounded-[1.15rem]">
          <div className="h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
            {lazyVisual ? <LazyProjectVisual slug={project.slug} /> : <ProjectVisual slug={project.slug} />}
          </div>
        </div>
      </ViewTransition>
      <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-5">
        <div className="min-w-0">
          <p className="text-[0.88rem] text-mist">{project.kind}</p>
          <h3 className="heading mt-1 text-[clamp(1.6rem,2.4vw,2.1rem)]">{project.name}</h3>
          <p className="mt-2 truncate text-[0.88rem] text-dim">{project.stack.slice(0, 4).join("  /  ")}</p>
        </div>
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgb(140_165_255/0.25)] text-ink transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-void group-hover:shadow-[0_0_30px_rgb(255_255_255/0.5)]"
          aria-hidden="true"
        >
          <Arrow />
        </span>
      </div>
    </Link>
  )
}
