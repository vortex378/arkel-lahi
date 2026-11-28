import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { CertRows, FeaturedCerts } from "@/components/cert-list"
import { award, microsoftCerts, otherCerts, transcriptUrl } from "@/content/site"

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Verified credentials of Arkel Lahi: Microsoft Certified Azure AI Cloud Developer Associate (AI-200) and Azure AI Apps and Agents Developer Associate (AI-103), plus HackerRank certificates.",
  alternates: { canonical: "/credentials" },
}

export default function CredentialsPage() {
  return (
    <>
      <PageIntro
        seed={11}
        legend="Every entry links to the issuer"
        title="Credentials"
        lead={
          <>
            Two Microsoft associate certifications in Azure AI, seven verified HackerRank certificates and a national
            cybersecurity award. Click any of them to check it with the issuer.
          </>
        }
      >
        <a href={transcriptUrl} target="_blank" rel="noopener noreferrer" className="btn-signal mt-8">
          Open my Microsoft transcript
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </PageIntro>

      <section className="shell pb-20" aria-labelledby="microsoft">
        <h2 id="microsoft" className="type-wide mb-8 text-[length:var(--text-h3)]">
          Microsoft
        </h2>
        <FeaturedCerts certs={microsoftCerts} showSkills />
        <p className="mt-5 text-[0.95rem] text-ink-soft">
          Microsoft associate certifications are renewed every year with a free online assessment.
        </p>
      </section>

      <section className="shell pb-20" aria-labelledby="other">
        <h2 id="other" className="type-wide mb-4 text-[length:var(--text-h3)]">
          Skill and role certificates
        </h2>
        <CertRows certs={otherCerts} />
      </section>

      <section className="shell pb-28" aria-labelledby="awards">
        <h2 id="awards" className="type-wide mb-4 text-[length:var(--text-h3)]">
          Awards
        </h2>
        <ul>
          <li className="rule grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
            <div>
              <p className="type-wide text-xl">{award.title}</p>
              <p className="mt-1 text-[0.95rem] text-ink-soft">
                {award.category}, SimSpace cyber range, {award.date}
              </p>
            </div>
            <a href={award.sources[0].href} target="_blank" rel="noopener noreferrer" className="link-map font-[620]">
              Official results
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </section>
    </>
  )
}
