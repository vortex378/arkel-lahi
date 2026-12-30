import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { ContactForm } from "@/components/contact-form"
import { CopyEmail } from "@/components/copy-email"
import { Arrow } from "@/components/project-card"
import { person, whatsappLink } from "@/content/site"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Kontaktoni Arkel Lahi, inxhinier softueri në Tiranë, për një pozicion pune, bashkëpunim në distancë ose një projekt faqeje interneti. Email, WhatsApp, LinkedIn dhe GitHub."

export const metadata: Metadata = pageMeta({ title: "Kontakt", description, path: "/sq/kontakt" })

const crumbs = [
  { name: "Ballina", path: "/sq" },
  { name: "Kontakt", path: "/sq/kontakt" },
]

export default function Kontakt() {
  const links = [
    { label: "WhatsApp", value: person.whatsappDisplay, href: whatsappLink("Përshëndetje Arkel,") },
    { label: "LinkedIn", value: "in/arkel-lahi", href: person.linkedin },
    { label: "GitHub", value: "vortex378", href: person.github },
  ]
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "ContactPage", path: "/sq/kontakt", name: "Kontakt", description, locale: "sq" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      <PageHero
        crumbs={crumbs}
        locale="sq"
        kicker="Kontakt"
        title="Le të flasim."
        word="Përshëndetje"
        lead="Po punësoni për një rol inxhinierik, apo ju duhet një faqe për biznesin tuaj? Më tregoni pak dhe do t'ju përgjigjem brenda një dite."
        tone="cyan"
      />
      <section className="shell grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div id="hire" className="scroll-mt-32">
          <span id="project" className="block scroll-mt-32" aria-hidden="true" />
          <div data-play data-reveal className="relative rounded-[1.75rem] p-px">
            <span className="ring-light opacity-40" aria-hidden="true" />
            <div className="relative rounded-[calc(1.75rem-1px)] bg-[linear-gradient(160deg,#0d1533,#060a17_65%)] p-6 md:p-10">
              <ContactForm locale="sq" />
            </div>
          </div>
        </div>
        <aside aria-label="Kontakt i drejtpërdrejtë" className="space-y-4">
          <div data-reveal className="spot p-7">
            <p className="text-[0.9rem] text-dim">Email</p>
            <a href={`mailto:${person.email}`} className="link-glow mt-2 inline-block break-all text-[1.2rem] font-[620]">
              {person.email}
            </a>
            <div className="mt-3 -ml-4">
              <CopyEmail email={person.email} label="Kopjo emailin" copiedLabel="Emaili u kopjua" />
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
              <span className="sr-only">(hapet në një skedë të re)</span>
            </a>
          ))}
          <div data-reveal className="glass flex items-center gap-3 rounded-2xl p-5 text-mist">
            <span className="live-dot h-2.5 w-2.5" />
            Tiranë, Shqipëri, i hapur për punë në distancë
          </div>
        </aside>
      </section>
    </Page>
  )
}
