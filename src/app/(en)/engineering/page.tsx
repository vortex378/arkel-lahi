import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { JournalList } from "@/components/journal-list"
import { publishedArticles } from "@/content/articles"
import { breadcrumbNode, ids, pageMeta, site, webPageNode } from "@/lib/seo"

const description =
  "Engineering notes by Arkel Lahi: performance on a WebGL site, optimistic concurrency, event-driven pipelines with Go and Kafka. Each article links to the code or the measurements behind it."

export const metadata: Metadata = pageMeta({ title: "Engineering journal", description, path: "/engineering" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Journal", path: "/engineering" },
]

export default function JournalPage() {
  return (
    <Page>
      <JsonLd
        nodes={[
          {
            ...webPageNode({ type: "CollectionPage", path: "/engineering", name: "Engineering journal", description, locale: "en" }),
            mainEntity: {
              "@type": "Blog",
              "@id": `${site}/engineering#blog`,
              name: "Engineering journal",
              author: { "@id": ids.person },
              blogPost: publishedArticles.map((a) => ({ "@id": `${site}/engineering/${a.slug}#article` })),
            },
          },
          breadcrumbNode(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        kicker="Journal"
        word="Notes"
        title="Engineering notes, with the code attached."
        lead="Write-ups of problems I've actually worked on. Every article links to the repository or the measurements it's based on."
        tone="cyan"
      />
      <section className="shell pb-24 md:pb-32" aria-label="Articles">
        <JournalList />
      </section>
    </Page>
  )
}
