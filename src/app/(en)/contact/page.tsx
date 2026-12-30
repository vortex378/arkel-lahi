import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"
import { CopyEmail } from "@/components/copy-email"
import { Arrow } from "@/components/project-card"
import { person, whatsappLink } from "@/content/site"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Contact Arkel Lahi, software engineer in Tirana, about a full-time role, remote collaboration or a website project. Email, WhatsApp, LinkedIn and GitHub."

export const metadata: Metadata = pageMeta({ title: "Contact", description, path: "/contact" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]

export default function ContactPage() {
  const links = [
    { label: "WhatsApp", value: person.whatsappDisplay, href: whatsappLink("Hi Arkel,") },
    { label: "LinkedIn", value: "in/arkel-lahi", href: person.linkedin },
    { label: "GitHub", value: "vortex378", href: person.github },
  ]
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "ContactPage", path: "/contact", name: "Contact", description, locale: "en" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      <PageHero
        crumbs={crumbs}
        kicker="Contact"
        title="Let's talk."
        word="Say hello"
        lead="Hiring for an engineering role, or need a website for your business? Tell me a little about it and I'll reply within a day."
        tone="cyan"
      />
      <section className="shell grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div id="hire" className="scroll-mt-32">
          <span id="project" className="block scroll-mt-32" aria-hidden="true" />
          <div data-play data-reveal className="relative rounded-[1.75rem] p-px">
            <span className="ring-light opacity-40" aria-hidden="true" />
            <div className="relative rounded-[calc(1.75rem-1px)] bg-[linear-gradient(160deg,#0d1533,#060a17_65%)] p-6 md:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
        <aside aria-label="Direct contact" className="space-y-4">
          <div data-reveal className="spot p-7">
            <p className="text-[0.9rem] text-dim">Email</p>
            <a href={`mailto:${person.email}`} className="link-glow mt-2 inline-block break-all text-[1.2rem] font-[620]">
              {person.email}
            </a>
            <div className="mt-3 -ml-4">
              <CopyEmail email={person.email} />
            </div>
          </div>
          {links.map((l) => (
            <a key={l.label} data-rise href={l.href} target="_blank" rel="noopener noreferrer" className="spot group flex items-center justify-between p-7">
              <span>
                <span className="block text-[0.9rem] text-dim">{l.label}</span>
                <span className="mt-1 block text-[1.15rem] font-[600]">{l.value}</span>
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgb(140_165_255/0.25)] transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-void">
                <Arrow />
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
          <div data-reveal className="glass flex items-center gap-3 rounded-2xl p-5 text-mist">
            <span className="live-dot h-2.5 w-2.5" />
            {person.location}, open to remote work
          </div>
        </aside>
      </section>
    </Page>
  )
}
