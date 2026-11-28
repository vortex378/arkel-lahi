import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { ProjectList } from "@/components/project-list"
import { person, projects } from "@/content/site"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Arkel Lahi: a real-estate pre-sales platform, a cybersecurity training platform, business software in Next.js and .NET, an event-driven Go and Kafka pipeline and live client websites.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <>
      <PageIntro
        seed={31}
        legend="Live demos and public code"
        title="Work"
        lead={<>Each project has a live demo or preview and its full source on GitHub. Where a demo simplifies the backend, the case study says so.</>}
      />
      <section className="shell pb-20" aria-label="Projects">
        <ProjectList items={projects} />
      </section>
      <section className="shell pb-28">
        <p className="measure text-ink-soft">
          More on GitHub, including SlotRent, Vitrina, RentSpace and TableGo:{" "}
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="link-map font-[600]">
            github.com/vortex378
          </a>
          .
        </p>
      </section>
    </>
  )
}
