import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { JournalList } from "@/components/journal-list"
import { breadcrumbNode, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Shënime inxhinierike nga Arkel Lahi: performanca në një faqe me WebGL, konkurrenca optimiste, pipeline me ngjarje në Go dhe Kafka. Artikujt janë në anglisht dhe lidhen me kodin ose matjet."

export const metadata: Metadata = pageMeta({ title: "Artikuj inxhinierikë", description, path: "/sq/artikuj" })

const crumbs = [
  { name: "Ballina", path: "/sq" },
  { name: "Artikuj", path: "/sq/artikuj" },
]

export default function Artikuj() {
  return (
    <Page>
      <JsonLd nodes={[webPageNode({ type: "CollectionPage", path: "/sq/artikuj", name: "Artikuj inxhinierikë", description, locale: "sq" }), breadcrumbNode(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        locale="sq"
        kicker="Artikuj"
        word="Shënime"
        title="Shënime inxhinierike, me kodin bashkë."
        lead="Shkrime për probleme mbi të cilat kam punuar vërtet. Çdo artikull lidhet me repository-n ose me matjet ku bazohet. Artikujt janë në anglisht."
        tone="cyan"
      />
      <section className="shell pb-24 md:pb-32" aria-label="Artikujt">
        <JournalList locale="sq" />
      </section>
    </Page>
  )
}
