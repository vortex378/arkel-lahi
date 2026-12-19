import type { Metadata } from "next"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { HoloCard } from "@/components/holo-card"
import { Arrow } from "@/components/project-card"
import { award, courseCerts, microsoftCerts, otherCerts, transcriptUrl, type Certification } from "@/content/site"
import { glowBox } from "@/lib/glow"

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Credentials of Arkel Lahi: Microsoft Certified Azure AI Cloud Developer Associate (AI-200) and Azure AI Apps and Agents Developer Associate (AI-103), seven HackerRank certificates, courses from Tirana Center of Technology and Udemy, and a national cybersecurity award.",
  alternates: { canonical: "/credentials" },
}

export default function CredentialsPage() {
  return (
    <Page>
      <PageHero
        kicker="Verified credentials"
        title="Every claim, one click from proof."
        lead={`Two Microsoft associate certifications in Azure AI, seven HackerRank certificates, ${courseCerts.length} courses and a national cybersecurity award. Where the issuer has a public verification page, the card links to it.`}
        tone="cyan"
      >
        <div data-reveal className="mt-10">
          <a href={transcriptUrl} target="_blank" rel="noopener noreferrer" data-magnetic="0.25" className="btn-primary text-lg">
            Open my Microsoft transcript
            <Arrow />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </PageHero>

      <section className="shell pb-20 md:pb-28" aria-labelledby="ms">
        <h2 id="ms" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Microsoft
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {microsoftCerts.map((c) => (
            <div key={c.credentialId} data-reveal>
              <HoloCard cert={c} showSkills />
            </div>
          ))}
        </div>
        <p data-reveal className="mt-6 text-[0.95rem] text-dim">
          Microsoft associate certifications are renewed every year with a free online assessment.
        </p>
      </section>

      <section className="shell pb-20 md:pb-28" aria-labelledby="skills-certs">
        <h2 id="skills-certs" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Role and skill certificates
        </h2>
        <CertGrid certs={otherCerts} />
      </section>

      <section className="shell pb-20 md:pb-28" aria-labelledby="courses">
        <h2 id="courses" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Courses and training
        </h2>
        <p data-reveal className="mt-4 max-w-xl text-mist">
          From Tirana Center of Technology (TCT) and Udemy. Certificates without a public verification page show their ID
          instead of a link.
        </p>
        <CertGrid certs={courseCerts} />
      </section>

      <section className="shell pb-24 md:pb-36" aria-labelledby="awards">
        <h2 id="awards" data-split className="heading text-[clamp(2rem,4vw,3.2rem)]">
          Awards
        </h2>
        <a
          href={award.sources[0].href}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          className="spot group relative mt-10 flex flex-col gap-8 overflow-hidden p-8 md:flex-row md:items-center md:p-12"
          style={{ "--spot-color": "255 122 69" } as CSSProperties}
        >
          <div aria-hidden="true" className="pointer-events-none" style={glowBox("255 122 69", 0.22, "29rem", { left: "-8rem", top: "calc(50% - 14.5rem)" })} />
          <span className="display relative bg-[linear-gradient(160deg,#ffb08f,#ff7a45_45%,#8b6cff)] bg-clip-text text-[clamp(5rem,12vw,9rem)] leading-[0.8] text-transparent">
            3rd
          </span>
          <span className="relative">
            <span className="heading block text-[clamp(1.6rem,2.8vw,2.4rem)]">{award.title}</span>
            <span className="mt-3 block max-w-2xl text-mist">{award.detail}</span>
            <span className="mt-6 inline-flex items-center gap-1.5 font-[620] text-ink">
              <span className="link-glow">Official results</span>
              <Arrow />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </span>
        </a>
      </section>
    </Page>
  )
}

function CertGrid({ certs }: { certs: Certification[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <li key={`${c.issuer}-${c.name}`} data-reveal>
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
