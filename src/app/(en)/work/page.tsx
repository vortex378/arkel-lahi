import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { WorkGrid } from "@/components/work-grid"
import { person, projects } from "@/content/site"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbNode, pageMeta, site, webPageNode } from "@/lib/seo"

const description =
  "Software projects by Arkel Lahi with live demos and source code: Next.js and .NET business apps, a security training platform, a Go and Kafka pipeline."

export const metadata: Metadata = pageMeta({ title: "Projects: web apps, APIs and AI demos", description, path: "/work" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
]

export default function WorkPage() {
  return (
    <Page>
      <JsonLd
        nodes={[
          {
            ...webPageNode({ type: "CollectionPage", path: "/work", name: "Projects", description, locale: "en" }),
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
        kicker="Work"
        word="Shipped"
        title="Things I've built and shipped."
        lead="Every project has a live demo or preview and its full source on GitHub. Where a demo simplifies the backend, the case study says so."
      />
      <section className="shell pb-24 md:pb-32" aria-label="Projects">
        <WorkGrid projects={projects} />
        <p data-reveal className="mt-16 text-mist">
          More on GitHub, including SlotRent, Vitrina, RentSpace and TableGo:{" "}
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="link-glow font-[600] text-ink">
            github.com/vortex378
          </a>
        </p>
      </section>
    </Page>
  )
}
