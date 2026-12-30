import type { Metadata } from "next"
import Link from "next/link"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { LiveSiteList } from "@/components/live-sites"
import { Arrow } from "@/components/project-card"
import { person, projects } from "@/content/site"
import { projectsSq } from "@/content/landing"
import { caseStudies } from "@/content/case-studies"
import { liveSitesSq } from "@/content/sq"
import { breadcrumbNode, pageMeta, site, webPageNode } from "@/lib/seo"

const description =
  "Projektet e Arkel Lahi me demo të gjalla dhe kod të hapur: aplikacione në Next.js dhe .NET, platformë trajnimi për siguri kibernetike, Go dhe Kafka."

export const metadata: Metadata = pageMeta({ title: "Projektet: aplikacione web, API dhe demo me AI", description, path: "/sq/projektet" })

const crumbs = [
  { name: "Ballina", path: "/sq" },
  { name: "Projektet", path: "/sq/projektet" },
]

const typeSq: Record<string, string> = {
  "Product demo": "Demo produkti",
  "Training platform": "Platformë trajnimi",
  "Portfolio demo": "Demo portofoli",
  "Engineering demo": "Demo inxhinierike",
  "Client website": "Faqe për klient",
}

export default function Projektet() {
  return (
    <Page>
      <JsonLd
        nodes={[
          {
            ...webPageNode({ type: "CollectionPage", path: "/sq/projektet", name: "Projektet", description, locale: "sq" }),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site}/work/${p.slug}`, name: p.name })),
            },
          },
          breadcrumbNode(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        locale="sq"
        kicker="Projektet"
        word="Punë"
        title="Gjëra që i kam ndërtuar dhe publikuar."
        lead="Çdo projekt ka një demo ose parapamje të gjallë dhe kodin e plotë në GitHub. Kur një demo e thjeshton backend-in, rasti e thotë qartë. Rastet e plota janë në anglisht."
      />
      <section className="shell pb-16 md:pb-24" aria-label="Projektet">
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} data-reveal>
              <Link href={`/work/${p.slug}`} hrefLang="en" className="spot group flex h-full flex-col p-7 md:p-9" style={{ "--spot-color": "76 141 255" } as CSSProperties}>
                <span className="flex flex-wrap items-center gap-3 text-[0.9rem] text-mist">
                  {projectsSq[p.slug]?.kind ?? p.kind}
                  {caseStudies[p.slug] && (
                    <span className="rounded-full border border-[rgb(140_165_255/0.3)] px-3 py-0.5 text-[0.8rem]">{typeSq[caseStudies[p.slug].type]}</span>
                  )}
                </span>
                <span className="heading mt-2 text-[2rem]">{p.name}</span>
                <span className="mt-3 text-mist">{projectsSq[p.slug]?.line ?? p.summary}</span>
                <span className="mt-3 text-[0.88rem] text-dim">{p.stack.join(", ")}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-[620]">
                  <span className="link-glow">Lexoni rastin (anglisht)</span>
                  <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell pb-24 md:pb-32" aria-labelledby="live">
        <h2 id="live" data-split className="heading max-w-[16ch] text-[clamp(2rem,4.2vw,3.6rem)]">
          Faqe aktive.
        </h2>
        <div className="mt-10">
          <LiveSiteList sites={liveSitesSq("business")} />
        </div>
        <p data-reveal className="mt-16 text-mist">
          Më shumë në GitHub, përfshirë SlotRent, Vitrina, RentSpace dhe TableGo:{" "}
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="link-glow font-[600] text-ink">
            github.com/vortex378
          </a>
        </p>
      </section>
    </Page>
  )
}
