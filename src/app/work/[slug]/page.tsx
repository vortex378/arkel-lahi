import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ViewTransition, type CSSProperties } from "react"
import { Page } from "@/components/page"
import { ProjectVisual } from "@/components/project-visuals"
import { Arrow, rgbOf } from "@/components/project-card"
import { projects } from "@/content/site"
import { glow, glowBox } from "@/lib/glow"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: `${project.name}: ${project.kind}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  }
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const rgb = rgbOf(project.accent)

  return (
    <Page>
      <section className="relative isolate overflow-hidden" data-play style={{ "--spot-color": rgb } as CSSProperties}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift" style={glowBox(rgb, 0.35, "76rem", { right: "calc(-10% - 16rem)", top: "calc(-25% - 16rem)" })} />
          <div className="animate-drift [animation-delay:-9s]" style={glowBox("139 108 255", 0.2, "62rem", { left: "calc(-20% - 16rem)", top: "calc(30% - 16rem)" })} />
        </div>
        <div className="shell pt-36 md:pt-44">
          <Link href="/work" className="hero-rise inline-flex items-center gap-2 text-[0.95rem] text-mist transition-colors hover:text-white">
            <Arrow className="-rotate-[135deg]" />
            All work
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="kicker hero-rise [--d:0.04s]">
                {project.kind}
              </p>
              <h1 className="display hero-rise mt-5 [--d:0.08s] text-[clamp(3.2rem,8vw,7.5rem)]">
                {project.name}
              </h1>
            </div>
            <div>
              <p className="hero-rise text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-mist [--d:0.14s]">
                {project.summary}
              </p>
              <div className="hero-rise mt-8 flex flex-wrap gap-3 [--d:0.2s]">
                {project.live && (
                  <a href={project.live.href} target="_blank" rel="noopener noreferrer" data-magnetic="0.25" className="btn-primary">
                    {project.live.label}
                    <Arrow />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                <a href={project.code} target="_blank" rel="noopener noreferrer" data-magnetic="0.2" className="btn-ghost">
                  Read the code
                  <Arrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative mt-16 rounded-[1.75rem] p-px md:mt-20" data-live="always">
            <span className="ring-light" aria-hidden="true" />
            <div className="relative rounded-[calc(1.75rem-1px)] bg-void p-2 md:p-3">
              <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
                <div className="aspect-[640/420] overflow-hidden rounded-[1.3rem]">
                  <ProjectVisual slug={project.slug} />
                </div>
              </ViewTransition>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[2%] -bottom-24 -z-10 h-56" style={{ background: glow(rgb, 0.45) }} />
          </div>
        </div>
      </section>

      <section className="shell grid grid-cols-1 gap-14 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-20 md:py-32">
        <aside className="space-y-10 md:sticky md:top-32 md:self-start">
          <div data-reveal>
            <h2 className="text-[0.95rem] font-[600] text-mist">Built with</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="chip !text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className="text-[0.95rem] font-[600] text-mist">Category</h2>
            <p className="mt-2 text-lg">{project.category}</p>
          </div>
          {project.honestNote && (
            <div data-reveal className="glass rounded-2xl p-5">
              <h2 className="flex items-center gap-2 text-[0.95rem] font-[600] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgb(88_230_255)]" />
                Good to know
              </h2>
              <p className="mt-2 text-[0.98rem] text-mist">{project.honestNote}</p>
            </div>
          )}
        </aside>
        <div>
          <h2 data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
            What it shows
          </h2>
          <ul className="mt-10 space-y-4">
            {project.highlights.map((h) => (
              <li key={h} data-reveal className="spot flex gap-5 p-6 text-[1.08rem] leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: project.accent, boxShadow: `0 0 14px ${project.accent}` }}
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[rgb(140_165_255/0.12)]">
        <Link
          href={`/work/${next.slug}`}
          className="shell group flex flex-col gap-3 py-20 md:flex-row md:items-end md:justify-between md:py-28"
        >
          <span className="kicker">Next project</span>
          <span className="flex min-w-0 items-center gap-4 md:gap-6">
            <span className="display min-w-0 break-words text-[clamp(2rem,7vw,6rem)] transition-[letter-spacing,color] duration-700 ease-[var(--ease-out-expo)] group-hover:tracking-[-0.01em] group-hover:text-white">
              {next.name}
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border md:h-16 md:w-16 border-[rgb(140_165_255/0.25)] transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-void group-hover:shadow-[0_0_40px_rgb(255_255_255/0.5)]">
              <Arrow className="h-6 w-6" />
            </span>
          </span>
        </Link>
      </section>
    </Page>
  )
}
