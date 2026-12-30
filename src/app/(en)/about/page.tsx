import type { Metadata } from "next"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { Page } from "@/components/page"
import { SpecStack } from "@/components/spec-stack"
import { AwardMoment } from "@/components/award-moment"
import { Monogram } from "@/components/header"
import { Arrow } from "@/components/project-card"
import { about, person, service, skills, timeline } from "@/content/site"
import { glowBox } from "@/lib/glow"
import { JsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { breadcrumbNode, ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "About Arkel Lahi: Albanian software engineer in Tirana, officer cadet at the Armed Forces Academy, Microsoft Certified in Azure AI and 3rd place in AKSK's National Cybersecurity Marathon 2025."

export const metadata: Metadata = pageMeta({ title: "About me", description, path: "/about", type: "profile" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]

const icons: Record<string, ReactNode> = {
  Cyber: (
    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
      <path d="M16 3l10 4v8c0 7-4.5 12-10 14C10.5 27 6 22 6 15V7z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11.5 15.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Networks: (
    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
      <circle cx="16" cy="6" r="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="25" r="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26" cy="25" r="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="18" r="2.2" fill="currentColor" />
      <path d="M16 9v7M14.3 19.4L8.4 23M17.7 19.4l5.9 3.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "AI intelligence": (
    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
      <path d="M16 4c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M25 19c.5 2.5 1.5 3.5 4 4-2.5.5-3.5 1.5-4 4-.5-2.5-1.5-3.5-4-4 2.5-.5 3.5-1.5 4-4z" fill="currentColor" />
    </svg>
  ),
}

const tints = ["88 230 255", "76 141 255", "139 108 255"]

// The three things I am, each line drifting its own way as you scroll.
const heroLines = [
  { text: "Software engineer.", drift: -12, align: "" },
  { text: "Officer cadet.", drift: 14, align: "md:text-right" },
  { text: "Game developer.", drift: -10, align: "md:pl-[12vw]" },
]

export default function AboutPage() {
  const [manifesto, ...rest] = about.paragraphs
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "AboutPage", path: "/about", name: "About Arkel Lahi", description, locale: "en" }), mainEntity: { "@id": ids.person } }, breadcrumbNode(crumbs)]}
      />
      {/* Hero */}
      <section className="relative isolate overflow-clip pb-10 pt-28 md:pb-16 md:pt-36" aria-labelledby="about-title" data-play>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift" style={glowBox("139 108 255", 0.4, "70rem", { right: "calc(-12% - 15rem)", top: "calc(-35% - 15rem)" })} />
          <div className="animate-drift [animation-delay:-8s]" style={glowBox("88 230 255", 0.16, "56rem", { left: "calc(-18% - 15rem)", top: "calc(25% - 15rem)" })} />
        </div>
        <div className="shell">
          <Breadcrumbs crumbs={crumbs} className="hero-rise mb-8 md:mb-12" />
          <p className="kicker hero-rise">
            About me
          </p>
        </div>
        <h1 id="about-title" className="mt-8 md:mt-10">
          {heroLines.map((l, i) => (
            <span key={l.text} className={`block px-[clamp(1.25rem,4vw,3rem)] ${l.align}`}>
              <span data-x-scrub={l.drift} data-x-scrub-md className="block will-change-transform">
                <span
                  style={{ "--d": `${0.06 + i * 0.09}s` } as CSSProperties}
                  className={`display hero-rise block text-[clamp(2.7rem,12vw,4rem)] md:whitespace-nowrap md:text-[clamp(4rem,9.2vw,9.5rem)] ${i === 1 ? "about-line-alt" : "lit"}`}
                >
                  {l.text}
                </span>
              </span>
            </span>
          ))}
        </h1>
        <div data-hero-out="-20" className="shell mt-12 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <p className="hero-rise text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-mist [--d:0.3s] md:col-start-2">
            {about.intro}
          </p>
        </div>
      </section>

      {/* Manifesto: read along as you scroll */}
      <section className="shell py-24 md:py-40" aria-label="How I work">
        <p data-words className="heading max-w-[26ch] text-[clamp(1.9rem,4.3vw,3.9rem)] leading-[1.12]">
          {manifesto}
        </p>
      </section>

      {/* Bio */}
      <section className="shell grid gap-10 pb-24 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16 md:pb-32">
        <aside data-reveal data-play className="relative self-start overflow-hidden rounded-[1.75rem] p-px">
          <span className="ring-light" aria-hidden="true" />
          <div className="relative rounded-[calc(1.75rem-1px)] bg-[linear-gradient(160deg,#101a3c,#060a17_70%)] p-8">
            <div aria-hidden="true" className="pointer-events-none" style={glowBox("139 108 255", 0.3, "21rem", { right: "-8.5rem", top: "-8.5rem" })} />
            <Monogram size={84} />
            <p className="heading relative mt-8 text-[1.9rem]">{person.name}</p>
            <p className="relative mt-1 text-mist">{person.location}</p>
            <ul className="relative mt-7 flex flex-wrap gap-2">
              <li className="chip">Software engineer</li>
              <li className="chip">Game developer</li>
              <li className="chip">{service.rank}</li>
              <li className="chip">Founder, BlueGrid</li>
            </ul>
            <div className="relative mt-8 grid gap-3">
              <Link href="/contact#hire" className="btn-primary justify-center">
                Hire me
              </Link>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center">
                LinkedIn
              </a>
            </div>
          </div>
        </aside>
        <div className="space-y-7 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-mist">
          {rest.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Service: title holds still while the cards deal themselves */}
      <section className="relative isolate overflow-clip border-y border-[rgb(140_165_255/0.12)] bg-[rgb(6_10_23/0.6)]" aria-labelledby="service">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgb(140_165_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(140_165_255/0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent)]" />
          <div style={glowBox("255 122 69", 0.11, "60rem", { left: "-25rem", top: "calc(33% - 15rem)" })} />
        </div>
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[clamp(6rem,14svh,9rem)] lg:self-start">
            <p data-reveal className="kicker">
              {service.academy}, graduating {service.graduation}
            </p>
            <h2 id="service" className="display mt-6 text-[clamp(3rem,7vw,6.4rem)]">
              <span data-scramble>{service.rank}</span>
            </h2>
            <p data-reveal className="mt-6 max-w-md text-[clamp(1.08rem,1.5vw,1.3rem)] text-mist">
              Studying Information Technology and Cyber Security, with a focus on cyber, networks and AI intelligence.
            </p>
          </div>
          <SpecStack items={service.specialization.map((s, i) => ({ ...s, icon: icons[s.title], tint: tints[i] }))} />
        </div>
      </section>

      <AwardMoment />

      {/* Timeline: the rail fills as you read */}
      <section className="shell pb-24 pt-8 md:pb-36" aria-labelledby="timeline">
        <h2 id="timeline" data-split className="heading text-[clamp(2.4rem,5vw,4.4rem)]">
          The last year, in order.
        </h2>
        <ol data-track className="relative mt-16 md:ml-2">
          <span aria-hidden="true" className="timeline-rail" />
          <span aria-hidden="true" data-track-fill className="timeline-fill" />
          {timeline.map((t, i) => (
            <li key={t.title} data-track-item className="timeline-item relative pb-14 pl-10 last:pb-0 md:grid md:grid-cols-[13rem_1fr] md:gap-10 md:pl-14">
              <span aria-hidden="true" className={`timeline-dot ${i === timeline.length - 1 ? "is-now" : ""}`} />
              <p className="timeline-date">{t.date}</p>
              <div>
                <h3 className="timeline-title heading text-[clamp(1.5rem,2.6vw,2.2rem)]">{t.title}</h3>
                <p className="mt-2 max-w-2xl text-mist">{t.body}</p>
                {t.href && (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="link-glow mt-3 inline-flex items-center gap-1.5 text-[0.95rem] font-[600] text-ink">
                    Verify
                    <Arrow />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Toolkit: rows of tools sliding past each other */}
      <section className="overflow-clip pb-24 md:pb-36" aria-labelledby="toolkit">
        <div className="shell">
          <h2 id="toolkit" data-split className="heading text-[clamp(2.4rem,5vw,4.4rem)]">
            What I use every day.
          </h2>
        </div>
        <div className="mt-14 space-y-8 md:space-y-10">
          {skills.map((s, i) => (
            <div key={s.group}>
              <h3 className="shell text-[0.95rem] font-[600] text-mist">{s.group}</h3>
              <div className="mt-2 px-[clamp(1.25rem,4vw,3rem)]">
                <ul data-x-scrub={i % 2 ? 12 : -12} className="tool-row will-change-transform">
                  {s.items.map((item) => (
                    <li key={item} className="tool-item display">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Page>
  )
}
