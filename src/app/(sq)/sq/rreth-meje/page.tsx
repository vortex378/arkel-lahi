import type { Metadata } from "next"
import Link from "next/link"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { award, skills, timeline } from "@/content/site"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Rreth Arkel Lahi: inxhinier softueri në Tiranë, kadet oficer në Akademinë e Forcave të Armatosura dhe Microsoft Certified në Azure AI."

export const metadata: Metadata = pageMeta({ title: "Rreth meje", description, path: "/sq/rreth-meje", type: "profile" })

const crumbs = [
  { name: "Ballina", path: "/sq" },
  { name: "Rreth meje", path: "/sq/rreth-meje" },
]

const paragraphs = [
  "Më interesojnë po aq pjesët që përdoruesit nuk i shohin sa edhe ato që shohin: rregulla biznesi që nuk anashkalohen, të dhëna që mbeten të sakta kur dy persona klikojnë njëkohësisht, dhe ndërfaqe që ndihen të shpejta edhe në një telefon të lirë.",
  "Jam edhe kadet oficer në Akademinë e Forcave të Armatosura, ku studioj Teknologji Informacioni dhe Siguri Kibernetike dhe diplomohem në 2027. Kjo përgatitje ndikon në mënyrën si ndërtoj: nis nga supozimi që diçka do të shkojë keq dhe projektoj që të dështojë në mënyrë të sigurt.",
  "Jashtë shërbimit drejtoj BlueGrid, një studio të vogël që ndërton faqe për biznese lokale, dhe pas orarit ndërtoj dhe testoj Nightshift Legends, lojën time të garave për telefon në Unity. Jam i hapur për pozicione inxhinierike me kohë të plotë, në distancë ose në Tiranë.",
]

const specialization = [
  { title: "Kibernetikë", body: "Siguri mbrojtëse dhe hetim incidentesh, dhe zakone sigurie që i sjell në çdo sistem që ndërtoj." },
  { title: "Rrjete", body: "Si lidhen sistemet, ku prishen dhe si mbahen shërbimet të besueshme kur të dhënat vijnë vonë, dy herë ose në rend të gabuar." },
  { title: "Inteligjencë artificiale", body: "Të dhëna të kthyera në vendime me AI, me dy certifikime Microsoft për aplikacione, agjentë dhe zgjidhje cloud me Azure AI." },
]

const skillGroupsSq: Record<string, string> = {
  Languages: "Gjuhë programimi",
  "Web and APIs": "Web dhe API",
  "AI and cloud": "AI dhe cloud",
  Data: "Të dhëna",
  Quality: "Cilësia",
}

const timelineSq = [
  { date: "Dhjetor 2025", title: "Vendi i 3-të, Maratona Kombëtare e Sigurisë Kibernetike", body: "Kategoria e studentëve, finalja në platformën SimSpace, duke përfaqësuar Akademinë e Forcave të Armatosura." },
  { date: "Janar – mars 2026", title: "Software Engineer, Filtonhayes Digital", body: "Me kohë të pjesshme dhe në distancë: backend për një produkt fintech me Node.js dhe NestJS." },
  { date: "Maj 2026", title: "Shtatë certifikata HackerRank", body: "Mes tyre certifikatat e roleve Software Engineer dhe Frontend Developer (React), dhe SQL (Advanced)." },
  { date: "Shtator 2026", title: "Dy herë Microsoft Certified", body: "Azure AI Cloud Developer Associate (AI-200) dhe Azure AI Apps and Agents Developer Associate (AI-103)." },
  { date: "Nëntor 2026", title: "Nisa Nightshift Legends", body: "Një lojë garash për telefon që e dizajnoj, e ndërtoj dhe e testoj vetë, në Unity." },
  { date: "Tani", title: "I hapur për punë me kohë të plotë", body: "Ndërtoj produkte, drejtoj BlueGrid, testoj versionet e Nightshift Legends dhe kërkoj një ekip inxhinierik ku të bashkohem." },
]

export default function RrethMeje() {
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "AboutPage", path: "/sq/rreth-meje", name: "Rreth Arkel Lahi", description, locale: "sq" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      <PageHero
        crumbs={crumbs}
        locale="sq"
        kicker="Rreth meje"
        word="Arkel"
        title="Inxhinier softueri, kadet oficer, zhvillues lojërash."
        lead="Jam inxhinier softueri full-stack nga Tirana. Ndërtoj aplikacione web të shpejta e të sigurta dhe funksione me AI me Next.js, TypeScript, .NET dhe PostgreSQL, dhe jam Microsoft Certified në Azure AI."
        tone="ember"
      />

      <section className="shell grid gap-10 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:pb-24" aria-label="Kush jam">
        <div />
        <div className="space-y-6 text-[1.12rem] leading-relaxed text-mist">
          {paragraphs.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="shell py-16 md:py-24" aria-labelledby="service">
        <h2 id="service" data-split className="heading max-w-[20ch] text-[clamp(2rem,4.2vw,3.6rem)]">
          Specializimi në akademi.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {specialization.map((s) => (
            <article key={s.title} data-reveal className="spot p-7">
              <h3 className="text-[1.25rem] font-[680] text-ink">{s.title}</h3>
              <p className="mt-3 text-mist">{s.body}</p>
            </article>
          ))}
        </div>
        <div data-reveal className="glass mt-8 rounded-2xl p-6 md:p-8">
          <p className="font-[650] text-ink">Vendi i 3-të, Maratona Kombëtare e Sigurisë Kibernetike 2025</p>
          <p className="mt-2 text-mist">
            Kategoria e studentëve. Garova individualisht në finalen në platformën SimSpace, duke përfaqësuar Akademinë e Forcave të
            Armatosura. Maratona u organizua nga Autoriteti Kombëtar për Sigurinë Kibernetike (AKSK), me mbështetjen e Departamentit
            të Shtetit të SHBA.
          </p>
          <p className="mt-3 text-[0.95rem]">
            {award.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 && " · "}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-glow text-mist">
                  {i === 0 ? "Rezultatet zyrtare (AKSK)" : "Finalja në SimSpace"}
                  <span className="sr-only"> (hapet në një skedë të re)</span>
                </a>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="shell py-16 md:py-24" aria-labelledby="skills">
        <h2 id="skills" data-split className="heading text-[clamp(2rem,4.2vw,3.6rem)]">
          Mjetet me të cilat punoj.
        </h2>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map((g) => (
            <div key={g.group} data-reveal>
              <dt className="text-[0.95rem] font-[600] text-mist">{skillGroupsSq[g.group] ?? g.group}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="chip !text-ink">
                    {i}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell pb-24 pt-16 md:pb-32 md:pt-24" aria-labelledby="timeline">
        <h2 id="timeline" data-split className="heading text-[clamp(2rem,4.2vw,3.6rem)]">
          Datat që mund të verifikohen.
        </h2>
        <ol className="mt-10 border-t border-[rgb(140_165_255/0.14)]">
          {timelineSq.map((t, i) => {
            const href = timeline[i]?.href
            return (
              <li key={t.title} data-reveal className="grid gap-2 border-b border-[rgb(140_165_255/0.14)] py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-[0.92rem] text-dim">{t.date}</p>
                <div>
                  <p className="text-[1.15rem] font-[650] text-ink">
                    {href ? (
                      <a href={href} target={href.startsWith("http") && !href.includes("arkellahi.com") ? "_blank" : undefined} rel="noopener noreferrer" className="link-glow">
                        {t.title}
                      </a>
                    ) : (
                      t.title
                    )}
                  </p>
                  <p className="mt-2 max-w-[40rem] text-mist">{t.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/sq/punesim" className="btn-primary">
            Më punëso
          </Link>
          <Link href="/sq/certifikimet" className="btn-ghost">
            Certifikimet
          </Link>
        </div>
      </section>
    </Page>
  )
}
