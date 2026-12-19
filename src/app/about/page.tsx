import type { Metadata } from "next"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { Monogram } from "@/components/header"
import { Arrow } from "@/components/project-card"
import { about, award, person, service, skills, timeline } from "@/content/site"
import { glowBox } from "@/lib/glow"

export const metadata: Metadata = {
  title: "About",
  description:
    "Arkel Lahi: full-stack software engineer and game developer from Tirana, officer cadet at Albania's Armed Forces Academy, and 3rd place in AKSK's National Cybersecurity Marathon 2025.",
  alternates: { canonical: "/about" },
}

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

const tint = (rgb: string) => ({ "--spot-color": rgb }) as CSSProperties

export default function AboutPage() {
  return (
    <Page>
      <PageHero kicker="About me" title="Engineer by craft. Officer in training." lead={about.intro} tone="violet" />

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
          {about.paragraphs.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Service */}
      <section className="relative isolate overflow-hidden border-y border-[rgb(140_165_255/0.12)] bg-[rgb(6_10_23/0.6)]" aria-labelledby="service">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgb(140_165_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(140_165_255/0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent)]" />
          <div className="absolute inset-x-0 top-0 h-40 animate-scan bg-[linear-gradient(to_bottom,transparent,rgb(88_230_255/0.08),transparent)] [animation-duration:9s]" />
          <div style={glowBox("255 122 69", 0.11, "60rem", { left: "-25rem", top: "calc(33% - 15rem)" })} />
        </div>
        <div className="shell py-24 md:py-32">
          <p data-reveal className="kicker">
            {service.academy}, graduating {service.graduation}
          </p>
          <h2 id="service" className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
            <span data-scramble>{service.rank}</span>
          </h2>
          <p data-reveal className="mt-6 max-w-2xl text-[clamp(1.1rem,1.6vw,1.35rem)] text-mist">
            Studying Information Technology and Cyber Security, with a focus on cyber, networks and AI intelligence.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {service.specialization.map((s, i) => (
              <article key={s.title} data-reveal className="spot p-7 md:p-8" style={tint(["88 230 255", "76 141 255", "139 108 255"][i])}>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgb(140_165_255/0.2)] bg-[rgb(76_141_255/0.1)] text-cyan shadow-[0_0_30px_-8px_rgb(88_230_255/0.6)]">
                  {icons[s.title]}
                </span>
                <h3 className="heading mt-6 text-[1.7rem]">{s.title}</h3>
                <p className="mt-3 text-mist">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Award */}
      <section className="shell grid items-center gap-10 py-24 md:grid-cols-[auto_1fr] md:gap-20 md:py-36" aria-labelledby="award">
        <p
          data-reveal
          aria-hidden="true"
          className="display bg-[linear-gradient(160deg,#ffb08f,#ff7a45_40%,#8b6cff)] bg-clip-text text-[clamp(8rem,22vw,17rem)] leading-[0.8] text-transparent drop-shadow-[0_0_60px_rgb(255_122_69/0.45)]"
        >
          3rd
        </p>
        <div>
          <p data-reveal className="kicker">
            Award, {award.date}
          </p>
          <h2 id="award" data-split className="heading mt-5 text-[clamp(2rem,4vw,3.4rem)]">
            {award.title}
          </h2>
          <p data-reveal className="mt-3 text-lg text-ink">
            {award.category}, SimSpace cyber range
          </p>
          <p data-reveal className="mt-5 max-w-xl text-mist">
            {award.detail}
          </p>
          <ul data-reveal className="mt-8 flex flex-wrap gap-3">
            {award.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5 text-[0.95rem]">
                  {s.label}
                  <Arrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="shell pb-24 md:pb-36" aria-labelledby="timeline">
        <h2 id="timeline" data-split className="heading text-[clamp(2.4rem,5vw,4.4rem)]">
          The last year, in order.
        </h2>
        <ol className="relative mt-14 border-l border-[rgb(140_165_255/0.18)] pl-8 md:ml-4 md:pl-12">
          <span
            aria-hidden="true"
            className="absolute -left-px top-0 h-full w-px bg-[linear-gradient(to_bottom,#58e6ff,#8b6cff_60%,transparent)] shadow-[0_0_12px_rgb(88_230_255/0.7)]"
          />
          {timeline.map((t, i) => (
            <li key={t.title} data-reveal className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(2rem+6px)] top-1.5 h-3 w-3 rounded-full md:-left-[calc(3rem+6px)] ${i === timeline.length - 1 ? "live-dot shadow-[0_0_16px_rgb(60_227_138)]" : "bg-cyan shadow-[0_0_16px_rgb(88_230_255)]"}`}
              />
              <p className="text-[0.9rem] font-[600] text-cyan">{t.date}</p>
              <h3 className="heading mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)]">{t.title}</h3>
              <p className="mt-2 max-w-2xl text-mist">{t.body}</p>
              {t.href && (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="link-glow mt-3 inline-flex items-center gap-1.5 text-[0.95rem] font-[600] text-ink">
                  Verify
                  <Arrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Toolkit */}
      <section className="shell pb-24 md:pb-36" aria-labelledby="toolkit">
        <h2 id="toolkit" data-split className="heading text-[clamp(2.4rem,5vw,4.4rem)]">
          What I use every day.
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((s, i) => (
            <div
              key={s.group}
              data-reveal
              className={`spot p-7 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === skills.length - 1 && skills.length % 2 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <h3 className="text-[0.95rem] font-[600] text-mist">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item} className="chip !text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Page>
  )
}
