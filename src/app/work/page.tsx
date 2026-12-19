import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { WorkGrid } from "@/components/work-grid"
import { person, projects } from "@/content/site"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Arkel Lahi: a real-estate pre-sales platform, a cybersecurity training platform, business software in Next.js and .NET, an event-driven Go and Kafka pipeline and live client websites.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <Page>
      <PageHero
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
