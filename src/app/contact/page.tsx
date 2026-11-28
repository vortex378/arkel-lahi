import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { ContactForm } from "@/components/contact-form"
import { CopyEmail } from "@/components/copy-email"
import { person, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arkel Lahi about a role or a website project. Email, WhatsApp, LinkedIn and GitHub.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        seed={79}
        legend="I reply within a day"
        title="Contact"
        lead={<>Hiring, or need a website for your business? Tell me a little about it and I&apos;ll get back to you.</>}
      />
      <section className="shell grid gap-16 pb-28 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
        <div id="hire" className="scroll-mt-28">
          <span id="project" className="block scroll-mt-28" aria-hidden="true" />
          <ContactForm />
        </div>
        <aside aria-label="Direct contact">
          <dl className="space-y-8">
            <div>
              <dt className="type-label text-ink-soft">Email</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${person.email}`} className="link-map text-lg font-[560]">
                  {person.email}
                </a>
                <CopyEmail email={person.email} />
              </dd>
            </div>
            <div>
              <dt className="type-label text-ink-soft">WhatsApp</dt>
              <dd className="mt-2">
                <a href={whatsappLink("Hi Arkel,")} target="_blank" rel="noopener noreferrer" className="link-map text-lg font-[560]">
                  {person.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="type-label text-ink-soft">Profiles</dt>
              <dd className="mt-2 space-y-1.5 text-lg">
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link-map block w-fit">
                  LinkedIn
                </a>
                <a href={person.github} target="_blank" rel="noopener noreferrer" className="link-map block w-fit">
                  GitHub (vortex378)
                </a>
                <a href={person.githubLegacy} target="_blank" rel="noopener noreferrer" className="link-map block w-fit">
                  GitHub (arkellahi82-tech)
                </a>
              </dd>
            </div>
            <div>
              <dt className="type-label text-ink-soft">Based in</dt>
              <dd className="mt-2 text-lg">{person.location}, open to remote work</dd>
            </div>
          </dl>
        </aside>
      </section>
    </>
  )
}
