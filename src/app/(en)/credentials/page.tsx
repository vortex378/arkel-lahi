import type { Metadata } from "next"
import { Page } from "@/components/page"
import { Arrow } from "@/components/project-card"
import { CertDeck } from "@/components/cert-deck"
import { MicrosoftMoment } from "@/components/microsoft-moment"
import { AwardMoment } from "@/components/award-moment"
import { courseCerts, microsoftCerts, otherCerts, transcriptUrl, type Certification } from "@/content/site"
import { glowBox } from "@/lib/glow"
import { JsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Arkel Lahi's credentials: Microsoft Certified in Azure AI (AI-200 and AI-103), HackerRank certificates, courses and a national cybersecurity award, with sources."

export const metadata: Metadata = pageMeta({ title: "Certifications and credentials", description, path: "/credentials" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Credentials", path: "/credentials" },
]

export default function CredentialsPage() {
  const all = [...microsoftCerts, ...otherCerts, ...courseCerts]
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "CollectionPage", path: "/credentials", name: "Certifications and credentials", description, locale: "en" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      {/* Hero: every certificate, dealt as a fan of cards */}
      <section className="relative isolate overflow-clip" aria-labelledby="creds-title" data-play>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift" style={glowBox("88 230 255", 0.3, "70rem", { right: "calc(-10% - 15rem)", top: "calc(-30% - 15rem)" })} />
          <div className="animate-drift [animation-delay:-8s]" style={glowBox("76 141 255", 0.2, "60rem", { left: "calc(-15% - 15rem)", top: "calc(15% - 15rem)" })} />
          <div className="absolute inset-0 bg-[linear-gradient(rgb(140_165_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(140_165_255/0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,#000_20%,transparent_75%)]" />
        </div>
        <div className="shell grid items-end gap-10 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div data-hero-out="-16">
            <Breadcrumbs crumbs={crumbs} className="hero-rise mb-8 md:mb-12" />
            <p className="kicker hero-rise">
              {all.length} credentials
            </p>
            <h1 id="creds-title" className="display hero-rise mt-6 [--d:0.07s] max-w-[13ch] text-[clamp(3rem,7vw,6.2rem)]">
              Every claim, one click from proof.
            </h1>
            <p className="hero-rise mt-8 max-w-xl text-[clamp(1.1rem,1.6vw,1.3rem)] [--d:0.14s] leading-relaxed text-mist">
              Two Microsoft associate certifications in Azure AI, seven HackerRank certificates, {courseCerts.length} courses and a
              national cybersecurity award. Where the issuer has a public verification page, the card links to it.
            </p>
            <div className="hero-rise mt-10 [--d:0.2s]">
              <a href={transcriptUrl} target="_blank" rel="noopener noreferrer" data-magnetic="0.25" className="btn-primary text-lg">
                Open my Microsoft transcript
                <Arrow />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          {/* Microsoft last, so its cards land on top of the fan */}
          <CertDeck certs={[...courseCerts, ...otherCerts, ...microsoftCerts]} />
        </div>
      </section>

      <MicrosoftMoment certs={microsoftCerts} />

      <section className="shell pb-20 pt-8 md:pb-28" aria-labelledby="skills-certs">
        <h2 id="skills-certs" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Role and skill certificates
        </h2>
        <p data-reveal className="mt-4 max-w-xl text-mist">
          HackerRank certification tests, all passed in May 2026.
        </p>
        <CertGrid certs={otherCerts} />
      </section>

      <section className="shell pb-12 md:pb-16" aria-labelledby="courses">
        <h2 id="courses" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Courses and training
        </h2>
        <p data-reveal className="mt-4 max-w-xl text-mist">
          From Tirana Center of Technology (TCT) and Udemy. Certificates without a public verification page show their ID
          instead of a link.
        </p>
        <CertGrid certs={courseCerts} />
      </section>

      <AwardMoment headingId="awards" />
    </Page>
  )
}

function CertGrid({ certs }: { certs: Certification[] }) {
  return (
    <ul className="mt-10 grid gap-4 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
      {certs.map((c) => {
        const body = (
          <>
            <span className="text-[0.85rem] text-dim">
              {c.issuer}
              {c.issued && `, ${c.issued}`}
            </span>
            <span className="heading mt-3 text-[1.35rem]">{c.name}</span>
            <span className="mt-2 text-[0.88rem] text-mist">{c.skills.join(", ")}</span>
            {c.credentialId && <span className="mt-4 truncate font-mono text-[0.78rem] text-dim">{c.credentialId}</span>}
          </>
        )
        return (
          <li key={`${c.issuer}-${c.name}`} data-rise>
            {c.verifyUrl ? (
              <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" data-cursor="Verify" className="spot group flex h-full flex-col p-6">
                {body}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.92rem] font-[620] text-ink">
                  <span className="link-glow">Verify</span>
                  <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only">on {c.issuer} (opens in a new tab)</span>
                </span>
              </a>
            ) : (
              <div className="spot flex h-full flex-col p-6">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
