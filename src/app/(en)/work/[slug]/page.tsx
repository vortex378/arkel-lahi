import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ViewTransition, type CSSProperties } from "react"
import { Page } from "@/components/page"
import { ProjectVisual } from "@/components/project-visuals"
import { Arrow, rgbOf } from "@/components/project-card"
import { projects } from "@/content/site"
import { caseStudies } from "@/content/case-studies"
import { JsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { breadcrumbNode, ids, pageMeta, site, webPageNode } from "@/lib/seo"
import { glow, glowBox } from "@/lib/glow"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return pageMeta({
    title: `${project.name} case study: ${project.kind}`,
    description: caseStudies[project.slug]?.meta ?? project.summary,
    path: `/work/${project.slug}`,
    type: "article",
  })
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const rgb = rgbOf(project.accent)
  const study = caseStudies[project.slug]
  const path = `/work/${project.slug}`
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.name, path },
  ]

  return (
    <Page>
      <JsonLd
        nodes={[
          { ...webPageNode({ path, name: `${project.name} case study`, description: project.summary, locale: "en" }), mainEntity: { "@id": `${site}${path}#project` } },
          {
            "@type": "SoftwareSourceCode",
            "@id": `${site}${path}#project`,
            name: project.name,
            description: project.summary,
            codeRepository: project.code,
            ...(project.live ? { url: project.live.href } : {}),
            keywords: project.stack.join(", "),
            creativeWorkStatus: study?.type,
            author: { "@id": ids.person },
          },
          breadcrumbNode(crumbs),
        ]}
      />
      <section className="relative isolate overflow-hidden" data-play style={{ "--spot-color": rgb } as CSSProperties}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift" style={glowBox(rgb, 0.35, "76rem", { right: "calc(-10% - 16rem)", top: "calc(-25% - 16rem)" })} />
          <div className="animate-drift [animation-delay:-9s]" style={glowBox("139 108 255", 0.2, "62rem", { left: "calc(-20% - 16rem)", top: "calc(30% - 16rem)" })} />
        </div>
        <div className="shell pt-28 md:pt-36">
          <Breadcrumbs crumbs={crumbs} className="hero-rise" />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="kicker hero-rise [--d:0.04s]">
                {project.kind}
                {study && <span className="ml-3 rounded-full border border-[rgb(140_165_255/0.3)] px-3 py-1 text-[0.8rem] text-mist">{study.type}</span>}
              </p>
              <h1 className="display hero-rise mt-5 [--d:0.08s] text-[clamp(3.2rem,8vw,7.5rem)]">
                {project.name}
              </h1>
            </div>
            <div>
              <p className="hero-rise text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-mist [--d:0.14s]">
                {project.summary}
              </p>
              <div className="btn-pair hero-rise mt-8 flex flex-wrap gap-3 [--d:0.2s]">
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

      <section className="shell grid grid-cols-1 gap-12 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-20 md:py-32">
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
          {study && (
            <div data-reveal>
              <h2 className="text-[0.95rem] font-[600] text-mist">Project type</h2>
              <p className="mt-2 text-lg">{study.type}</p>
            </div>
          )}
          {study && (
            <div data-reveal>
              <h2 className="text-[0.95rem] font-[600] text-mist">My role</h2>
              <p className="mt-2 text-mist">{study.role}</p>
            </div>
          )}
          <div data-reveal className="glass rounded-2xl p-5">
            <h2 className="flex items-center gap-2 text-[0.95rem] font-[600] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgb(88_230_255)]" />
              Good to know
            </h2>
            <p className="mt-2 text-[0.98rem] text-mist">{study?.reality ?? project.honestNote}</p>
          </div>
        </aside>
        <div className="min-w-0 space-y-20">
          {study ? (
            <>
              <div>
                <h2 data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
                  The problem
                </h2>
                <p data-reveal className="mt-6 max-w-[44rem] text-[1.12rem] leading-relaxed text-mist">
                  {study.problem}
                </p>
              </div>
              <div>
                <h2 data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
                  How it&apos;s built
                </h2>
                <ul className="mt-8 space-y-3">
                  {study.architecture.map((a) => (
                    <li key={a} data-reveal className="flex gap-4 text-[1.05rem] leading-relaxed">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full" style={{ background: project.accent, boxShadow: `0 0 12px ${project.accent}` }} />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
                  Key decisions
                </h2>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {study.decisions.map((d) => (
                    <article key={d.title} data-reveal className="spot p-6 md:p-7">
                      <h3 className="text-[1.15rem] font-[680] text-ink">{d.title}</h3>
                      <p className="mt-3 text-mist">{d.body}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div>
                <h2 data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
                  Testing and delivery
                </h2>
                <ul className="mt-8 space-y-3">
                  {study.testing.map((t) => (
                    <li key={t} data-reveal className="flex gap-4 text-[1.05rem] leading-relaxed text-mist">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-live" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-10 md:grid-cols-2">
                <div>
                  <h2 data-reveal className="text-[1.4rem] font-[700] text-ink">
                    Known limitations
                  </h2>
                  <ul className="mt-5 space-y-3 text-mist">
                    {study.limitations.map((l) => (
                      <li key={l} data-reveal>
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 data-reveal className="text-[1.4rem] font-[700] text-ink">
                    What I&apos;d do next
                  </h2>
                  <ul className="mt-5 space-y-3 text-mist">
                    {study.next.map((n) => (
                      <li key={n} data-reveal>
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p data-reveal className="text-[0.95rem] text-dim">
                Sources:{" "}
                {study.sources.map((src, i) => (
                  <span key={src.href}>
                    {i > 0 && ", "}
                    <a href={src.href} target="_blank" rel="noopener noreferrer" className="link-glow text-mist">
                      {src.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                ))}
                . Related:{" "}
                <Link href="/full-stack-developer" className="link-glow text-mist">
                  full-stack development
                </Link>
                ,{" "}
                <Link href="/hire" className="link-glow text-mist">
                  hire me
                </Link>
                .
              </p>
            </>
          ) : (
            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li key={h} data-reveal className="spot p-6 text-[1.08rem] leading-relaxed">
                  {h}
                </li>
              ))}
            </ul>
          )}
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
