import type { Metadata } from "next"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { HoloCard } from "@/components/holo-card"
import { award, courseCerts, microsoftCerts, otherCerts, transcriptUrl } from "@/content/site"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Certifikimet e Arkel Lahi: Microsoft Certified në Azure AI (AI-200 dhe AI-103), certifikata HackerRank, kurse dhe një çmim për sigurinë kibernetike."

export const metadata: Metadata = pageMeta({ title: "Certifikimet", description, path: "/sq/certifikimet" })

const crumbs = [
  { name: "Ballina", path: "/sq" },
  { name: "Certifikimet", path: "/sq/certifikimet" },
]

const monthsSq: Record<string, string> = {
  January: "janar", February: "shkurt", March: "mars", April: "prill", May: "maj", June: "qershor",
  July: "korrik", August: "gusht", September: "shtator", October: "tetor", November: "nëntor", December: "dhjetor",
}
const dateSq = (s?: string) => (s ? s.replace(/[A-Z][a-z]+/, (m) => monthsSq[m] ?? m).replace(/^(\w+) (\d+), (\d{4})$/, "$2 $1 $3") : "")

export default function Certifikimet() {
  const rest = [...otherCerts, ...courseCerts]
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "CollectionPage", path: "/sq/certifikimet", name: "Certifikimet", description, locale: "sq" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      <PageHero
        crumbs={crumbs}
        locale="sq"
        kicker={`${microsoftCerts.length + rest.length} certifikime`}
        word="Prova"
        title="Çdo pretendim, një klik larg provës."
        lead="Dy certifikime associate të Microsoft në Azure AI, certifikata HackerRank, kurse dhe një çmim kombëtar për sigurinë kibernetike. Aty ku lëshuesi ka faqe publike verifikimi, karta lidhet me të."
        tone="cyan"
      >
        <div className="hero-rise mt-10 [--d:0.2s]">
          <a href={transcriptUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-lg">
            Hapni transkriptin në Microsoft Learn
            <span className="sr-only"> (hapet në një skedë të re)</span>
          </a>
        </div>
      </PageHero>
      <section className="shell pb-16 md:pb-24" aria-label="Microsoft">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {microsoftCerts.map((c) => (
            <div key={c.credentialId} data-reveal className="min-w-0">
              <HoloCard cert={c} locale="sq" />
            </div>
          ))}
        </div>
      </section>
      <section className="shell pb-16 md:pb-24" aria-labelledby="award">
        <h2 id="award" data-split className="heading text-[clamp(2rem,4.2vw,3.6rem)]">
          Çmimi.
        </h2>
        <div data-reveal className="glass mt-8 rounded-2xl p-6 md:p-8">
          <p className="font-[650] text-ink">Vendi i 3-të, Maratona Kombëtare e Sigurisë Kibernetike 2025 (kategoria e studentëve)</p>
          <p className="mt-2 text-mist">Organizuar nga Autoriteti Kombëtar për Sigurinë Kibernetike (AKSK). Dhjetor 2025.</p>
          <a href={award.sources[0].href} target="_blank" rel="noopener noreferrer" className="link-glow mt-3 inline-block text-mist">
            Rezultatet zyrtare (AKSK)
            <span className="sr-only"> (hapet në një skedë të re)</span>
          </a>
        </div>
      </section>
      <section className="shell pb-24 md:pb-32" aria-labelledby="more">
        <h2 id="more" data-split className="heading text-[clamp(2rem,4.2vw,3.6rem)]">
          Certifikata dhe kurse të tjera.
        </h2>
        <ul className="mt-10 border-t border-[rgb(140_165_255/0.14)]">
          {rest.map((c) => (
            <li key={`${c.issuer}-${c.name}`} data-reveal className="grid gap-1 border-b border-[rgb(140_165_255/0.14)] py-5 sm:grid-cols-[minmax(0,1fr)_12rem_auto] sm:items-center sm:gap-6">
              <span className="font-[620] text-ink">{c.name}</span>
              <span className="text-[0.92rem] text-dim">
                {c.issuer}
                {c.issued ? `, ${dateSq(c.issued)}` : ""}
              </span>
              {c.verifyUrl ? (
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="link-glow text-[0.95rem] text-mist">
                  Verifiko
                  <span className="sr-only"> {c.name} (hapet në një skedë të re)</span>
                </a>
              ) : (
                <span className="text-[0.88rem] text-dim">Pa faqe publike verifikimi</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
