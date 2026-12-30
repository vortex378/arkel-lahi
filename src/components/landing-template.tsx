import Link from "next/link"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { Arrow } from "@/components/project-card"
import { projects } from "@/content/site"
import { projectsSq, type Landing } from "@/content/landing"
import { breadcrumbNode, ids, webPageNode } from "@/lib/seo"
import type { Locale } from "@/lib/i18n"

const chrome = {
  en: { home: "Home", caseStudy: "Read the case study", faq: "Questions", related: "Related", external: "(opens in a new tab)" },
  sq: { home: "Ballina", caseStudy: "Lexoni rastin (anglisht)", faq: "Pyetje", related: "Të lidhura", external: "(hapet në një skedë të re)" },
}

const isExternal = (href: string) => href.startsWith("http")

// One template for the hiring and specialization pages, so each page differs in substance, not layout.
export function LandingTemplate({ page, locale }: { page: Landing; locale: Locale }) {
  const t = chrome[locale]
  const crumbs = [
    { name: t.home, path: locale === "sq" ? "/sq" : "/" },
    { name: page.crumb, path: page.path },
  ]
  return (
    <Page>
      <JsonLd
        nodes={[
          { ...webPageNode({ path: page.path, name: page.metaTitle, description: page.description, locale }), mainEntity: { "@id": ids.person } },
          breadcrumbNode(crumbs),
          {
            "@type": "FAQPage",
            inLanguage: locale,
            mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHero crumbs={crumbs} locale={locale} kicker={page.kicker} word={page.word} title={page.h1} lead={page.lead} tone={page.tone}>
        <div className="hero-rise mt-10 flex flex-wrap gap-4 [--d:0.2s]">
          {page.ctas.map((c) =>
            isExternal(c.href) ? (
              <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className={c.primary ? "btn-primary text-lg" : "btn-ghost text-lg"}>
                {c.label}
                <span className="sr-only"> {t.external}</span>
              </a>
            ) : (
              <Link key={c.href} href={c.href} data-magnetic={c.primary ? "0.3" : "0.2"} className={c.primary ? "btn-primary text-lg" : "btn-ghost text-lg"}>
                {c.label}
              </Link>
            ),
          )}
        </div>
      </PageHero>

      {page.sections.map((s) => (
        <section key={s.title} className="shell py-16 md:py-24" aria-label={s.title}>
          <h2 data-split className="heading max-w-[22ch] text-[clamp(2rem,4.2vw,3.6rem)]">
            {s.title}
          </h2>
          {"intro" in s && s.intro && (
            <p data-reveal className="mt-5 max-w-[42rem] text-mist">
              {s.intro}
            </p>
          )}

          {s.kind === "points" && (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {s.items.map((p) => (
                <article key={p.title} data-reveal className="spot flex flex-col p-7 md:p-8">
                  <h3 className="text-[1.25rem] font-[680] text-ink">{p.title}</h3>
                  <p className="mt-3 text-mist">{p.body}</p>
                  {p.href && (
                    <Link href={p.href} className="group mt-auto inline-flex items-center gap-2 pt-6 font-[620]">
                      <span className="link-glow">{p.linkLabel}</span>
                      <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          )}

          {s.kind === "projects" && (
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {s.slugs.map((slug) => {
                const p = projects.find((x) => x.slug === slug)
                if (!p) return null
                const sq = locale === "sq" ? projectsSq[slug] : null
                return (
                  <li key={slug} data-reveal>
                    <Link href={`/work/${slug}`} className="spot group flex h-full flex-col p-7 md:p-8" style={{ "--spot-color": "76 141 255" } as React.CSSProperties}>
                      <span className="text-[0.9rem] text-mist">{sq?.kind ?? p.kind}</span>
                      <span className="heading mt-1 text-[1.8rem]">{p.name}</span>
                      <span className="mt-3 text-mist">{sq?.line ?? p.summary}</span>
                      <span className="mt-2 text-[0.88rem] text-dim">{p.stack.slice(0, 5).join(", ")}</span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-[620]">
                        <span className="link-glow">{t.caseStudy}</span>
                        <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}

          {s.kind === "stack" && (
            <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {s.groups.map((g) => (
                <div key={g.name} data-reveal>
                  <dt className="text-[0.95rem] font-[600] text-mist">{g.name}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <span key={i} className="chip !text-ink">
                        {i}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {s.kind === "text" &&
            s.paragraphs.map((para) => (
              <p key={para} data-reveal className="mt-6 max-w-[44rem] text-[1.08rem] leading-relaxed text-mist">
                {para}
              </p>
            ))}
        </section>
      ))}

      <section className="shell py-16 md:py-24" aria-labelledby="faq">
        <h2 id="faq" data-split className="heading text-[clamp(2rem,4.2vw,3.6rem)]">
          {t.faq}
        </h2>
        <div className="mt-10 max-w-[48rem] border-t border-[rgb(140_165_255/0.14)]">
          {page.faq.map((f) => (
            <details key={f.q} data-reveal className="group border-b border-[rgb(140_165_255/0.14)] py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.12rem] font-[650] text-ink">
                {f.q}
                <span aria-hidden="true" className="text-cyan transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-mist">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav aria-label={t.related} className="shell pb-24 md:pb-32">
        <p className="text-[0.95rem] font-[600] text-mist">{t.related}</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {page.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="btn-ghost">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Page>
  )
}
