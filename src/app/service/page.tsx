import type { Metadata } from "next"
import Link from "next/link"
import { PageIntro } from "@/components/page-intro"
import { award, person, skills } from "@/content/site"

export const metadata: Metadata = {
  title: "Service",
  description:
    "Arkel Lahi is a Second Lieutenant specializing in cyber, networks and AI intelligence, and placed 3rd in Albania's National Cybersecurity Marathon 2025 on the SimSpace cyber range.",
  alternates: { canonical: "/service" },
}

const focus = [
  {
    title: "Cyber",
    body: "Defensive security, incident investigation and secure software: the mindset behind hardened auth, rate limiting and audit trails in everything I build.",
  },
  {
    title: "Networks",
    body: "How systems talk to each other and where they break: from network fundamentals to event-driven services that survive retries and out-of-order data.",
  },
  {
    title: "AI intelligence",
    body: "Turning data into decisions with AI: certified in building AI apps, agents and cloud AI solutions on Microsoft Azure.",
  },
]

export default function ServicePage() {
  return (
    <div className="on-night">
      <PageIntro
        night
        seed={23}
        legend="Albanian Armed Forces"
        title={person.rank}
        lead={<>Specializing in cyber, networks and AI intelligence. Trained at the Armed Forces Academy (AFA).</>}
      />

      <section className="shell grid gap-px pb-24 md:grid-cols-3 md:pb-32" aria-label="Areas of specialization">
        {focus.map((f, i) => (
          <div key={f.title} className={`py-8 md:px-8 md:py-2 ${i > 0 ? "rule md:border-t-0 md:border-l md:border-contour-night" : ""} ${i === 0 ? "md:pl-0" : ""}`}>
            <h2 className="type-wide text-[length:var(--text-h3)]">{f.title}</h2>
            <p className="mt-4 text-paper/75">{f.body}</p>
          </div>
        ))}
      </section>

      <section className="rule" aria-labelledby="award">
        <div className="shell grid gap-12 py-24 md:grid-cols-[auto_1fr] md:gap-20 md:py-32">
          <p className="type-display text-[clamp(7rem,18vw,14rem)] leading-[0.8] text-signal" aria-hidden="true">
            3rd
          </p>
          <div className="self-end">
            <p className="legend mb-4">Award, {award.date}</p>
            <h2 id="award" className="type-wide text-[length:var(--text-h2)]">
              {award.title}
            </h2>
            <p className="mt-2 text-lg text-paper/85">{award.category}</p>
            <p className="mt-6 measure text-paper/75">{award.detail}</p>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {award.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-map font-[600]">
                    {s.label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="rule" aria-labelledby="toolkit">
        <div className="shell py-24 md:py-32">
          <h2 id="toolkit" className="type-wide text-[length:var(--text-h2)]">
            Technical toolkit
          </h2>
          <p className="mt-4 measure text-paper/75">
            What I use day to day. Each item shows up in public code on{" "}
            <Link href="/work" className="link-map">
              the work page
            </Link>{" "}
            or in a verified certification.
          </p>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="type-label text-paper/60">{s.group}</dt>
                <dd className="mt-3 text-xl leading-relaxed">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rule">
        <div className="shell flex flex-col gap-6 py-20 md:flex-row md:items-center md:justify-between">
          <p className="type-wide text-[clamp(1.6rem,3vw,2.4rem)]">Hiring for a cyber, AI or developer role?</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact#hire" className="btn-signal">
              Get in touch
            </Link>
            <Link href="/credentials" className="btn-line">
              See credentials
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
