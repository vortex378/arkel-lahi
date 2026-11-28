import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageIntro } from "@/components/page-intro"
import { projects } from "@/content/site"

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

  return (
    <>
      <PageIntro seed={53 + index * 7} legend={project.kind} title={project.name} lead={project.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.live && (
            <a href={project.live.href} target="_blank" rel="noopener noreferrer" className="btn-signal">
              {project.live.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-line">
            Read the code
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </PageIntro>

      <section className="shell grid gap-14 pb-24 md:grid-cols-[1fr_2fr] md:gap-20">
        <aside>
          <h2 className="type-label text-ink-soft">Built with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-contour px-3 py-1 text-[0.95rem]">
                {s}
              </li>
            ))}
          </ul>
          {project.honestNote && (
            <div className="mt-10 border-l-2 border-signal pl-4">
              <h2 className="type-label text-ink-soft">Good to know</h2>
              <p className="mt-2 text-[0.98rem]">{project.honestNote}</p>
            </div>
          )}
        </aside>
        <div>
          <h2 className="type-wide text-[length:var(--text-h3)]">What it shows</h2>
          <ul className="mt-6">
            {project.highlights.map((h) => (
              <li key={h} className="rule flex gap-4 py-5 text-lg leading-relaxed">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="mt-2.5 shrink-0">
                  <path d="M5,0 L10,9 L0,9 Z" fill="var(--color-contour)" />
                </svg>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rule">
        <Link href={`/work/${next.slug}`} className="shell group flex flex-col gap-2 py-16 no-underline md:flex-row md:items-baseline md:justify-between">
          <span className="legend">Next project</span>
          <span className="type-display text-[clamp(2.4rem,6vw,5rem)] transition-[font-stretch] duration-500 group-hover:[font-stretch:100%]">
            {next.name}
          </span>
        </Link>
      </section>
    </>
  )
}
