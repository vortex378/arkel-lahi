import type { Metadata } from "next"
import Link from "next/link"
import { Suspense, type CSSProperties } from "react"
import { Page } from "@/components/page"
import { HomeHero } from "@/components/home-hero"
import { HoloCard } from "@/components/holo-card"
import { LiveSiteList } from "@/components/live-sites"
import { ExperienceSection } from "@/components/experience"
import { JournalList } from "@/components/journal-list"
import { JsonLd } from "@/components/json-ld"
import { Arrow } from "@/components/project-card"
import { award, game, microsoftCerts, projects, transcriptUrl } from "@/content/site"
import { projectsSq } from "@/content/landing"
import { capabilitiesSq, liveSitesSq, specializationsSq } from "@/content/sq"
import { glowBox } from "@/lib/glow"
import { ids, pageMeta, webPageNode } from "@/lib/seo"

const title = "Arkel Lahi | Inxhinier softueri në Tiranë"
const description =
  "Inxhinier softueri shqiptar në Tiranë, me .NET, Azure, React, Next.js dhe aplikacione me inteligjencë artificiale. Shihni projektet, certifikimet dhe disponueshmërinë."

export const metadata: Metadata = pageMeta({ title, absoluteTitle: true, description, path: "/sq", type: "profile" })

const spot = (rgb: string) => ({ "--spot-color": rgb }) as CSSProperties

export default function HomeSq() {
  return (
    <Page>
      <JsonLd nodes={[{ ...webPageNode({ type: "ProfilePage", path: "/sq", name: title, description, locale: "sq" }), mainEntity: { "@id": ids.person } }]} />
      <HomeHero locale="sq" />

      <Suspense>
        {/* Certifikimet */}
        <section className="cv-auto relative isolate overflow-hidden py-16 md:py-40" aria-labelledby="creds">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 id="creds" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
                  Microsoft Certified në Azure AI.
                </h2>
                <p data-reveal className="mt-5 max-w-xl text-mist">
                  Dy certifikime associate të fituara në shtator 2026. Klikoni një kartë për ta verifikuar në Microsoft Learn.
                </p>
              </div>
              <Link data-reveal href="/sq/certifikimet" className="btn-ghost">
                Të gjitha certifikimet
              </Link>
            </div>
            <div className="mt-9 md:mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              {microsoftCerts.map((c) => (
                <div key={c.credentialId} data-reveal className="min-w-0">
                  <HoloCard cert={c} locale="sq" />
                </div>
              ))}
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-5 border-t border-[rgb(140_165_255/0.14)] pt-8 sm:grid-cols-2">
              <li data-reveal>
                <a href={award.sources[0].href} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block font-[650] text-ink transition-colors group-hover:text-cyan">
                    Vendi i 3-të, Maratona Kombëtare e Sigurisë Kibernetike 2025
                  </span>
                  <span className="mt-1 block text-[0.92rem] text-dim">Rezultatet zyrtare të AKSK</span>
                </a>
              </li>
              <li data-reveal>
                <a href={transcriptUrl} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block font-[650] text-ink transition-colors group-hover:text-cyan">Transkripti në Microsoft Learn</span>
                  <span className="mt-1 block text-[0.92rem] text-dim">Provimet AI-200 dhe AI-103</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </Suspense>

      <Suspense>
        {/* Projektet */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="work">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              Produkte me demo të gjalla dhe kod të hapur.
            </h2>
            <Link data-reveal href="/sq/projektet" className="btn-ghost">
              Të gjitha projektet
            </Link>
          </div>
          <ul className="mt-9 md:mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/work/${p.slug}`} className="spot group flex h-full flex-col p-6 md:p-7" style={spot("76 141 255")}>
                  <span className="text-[0.9rem] text-mist">{projectsSq[p.slug]?.kind ?? p.kind}</span>
                  <span className="heading mt-1 text-[1.7rem]">{p.name}</span>
                  <span className="mt-3 text-mist">{projectsSq[p.slug]?.line ?? p.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-[620]">
                    <span className="link-glow">Rasti i plotë (anglisht)</span>
                    <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Suspense>

      <Suspense>
        {/* Ekspertiza */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="build">
          <h2 id="build" data-split className="heading max-w-[20ch] text-[clamp(2.4rem,5vw,4.4rem)]">
            Nga databaza te pikseli i fundit, me AI aty ku ndihmon.
          </h2>
          <div className="mt-9 md:mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {capabilitiesSq.map((c) => (
              <article key={c.title} data-reveal className="spot min-w-0 p-6 md:p-9">
                <h3 className="heading text-[1.7rem]">{c.title}</h3>
                <p className="mt-3 max-w-xl text-mist">{c.body}</p>
              </article>
            ))}
          </div>
          <nav aria-label="Specializimet" className="pill-grid mt-9 md:mt-12">
            {specializationsSq.map((l) => (
              <Link key={l.href} href={l.href} data-reveal className="btn-ghost">
                {l.label}
              </Link>
            ))}
          </nav>
        </section>
      </Suspense>

      <Suspense>
        {/* Faqet aktive */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="live">
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end">
            <h2 id="live" data-split className="heading max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              Aktive në internet tani.
            </h2>
            <p data-reveal className="max-w-[30rem] text-mist md:justify-self-end">
              Faqe që i ndërtova ose i rindërtova për biznese në Shqipëri dhe për komunitete lojërash, plus shumë të tjera që i
              rregullova, i përshpejtova ose i rikthyeva online.
            </p>
          </div>
          <h3 data-reveal className="mt-10 md:mt-16 text-[0.95rem] font-[600] text-mist">
            Biznese
          </h3>
          <div className="mt-4">
            <LiveSiteList sites={liveSitesSq("business")} />
          </div>
          <h3 data-reveal className="mt-10 md:mt-14 text-[0.95rem] font-[600] text-mist">
            Komunitete lojërash
          </h3>
          <div className="mt-4">
            <LiveSiteList sites={liveSitesSq("gaming")} />
          </div>
        </section>
      </Suspense>

      <Suspense>
        <ExperienceSection locale="sq" />
      </Suspense>

      <Suspense>
        {/* Loja */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="game">
          <Link href={`/${game.slug}`} hrefLang="en" className="spot group relative block overflow-hidden p-6 md:p-14" style={spot("255 46 126")}>
            <div aria-hidden="true" className="pointer-events-none" style={glowBox("255 46 126", 0.2, "34rem", { right: "-12rem", top: "-14rem" })} />
            <p className="text-[0.98rem] font-[600] text-[#ff7fb0]">{game.name}</p>
            <h2 id="game" className="heading mt-3 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)]">
              Pas errësirës, ndërtoj një lojë garash.
            </h2>
            <p className="mt-5 max-w-[40rem] text-mist">
              {game.name} është një lojë garash rrugore për telefon, e bërë në Shqipëri. Si zhvilluesi i saj, e dizajnoj, e programoj
              dhe e testoj vetë në Unity.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-[620]">
              <span className="link-glow">Rreth lojës (anglisht)</span>
              <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </section>
      </Suspense>

      <Suspense>
        {/* Artikuj */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="articles">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="articles" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              Shënime inxhinierike.
            </h2>
            <Link data-reveal href="/sq/artikuj" className="btn-ghost">
              Të gjithë artikujt
            </Link>
          </div>
          <div className="mt-9 md:mt-12">
            <JournalList locale="sq" limit={3} />
          </div>
        </section>
      </Suspense>

      <Suspense>
        {/* Punësim */}
        <section className="shell cv-auto pb-16 md:pb-36" aria-labelledby="hire-cta">
          <div className="spot relative overflow-hidden p-6 md:p-14" style={spot("88 230 255")}>
            <div aria-hidden="true" className="pointer-events-none" style={glowBox("88 230 255", 0.18, "34rem", { right: "-12rem", top: "-14rem" })} />
            <h2 id="hire-cta" data-split className="heading max-w-[20ch] text-[clamp(2.2rem,4.6vw,4rem)]">
              Kërkoni një inxhinier softueri?
            </h2>
            <p data-reveal className="mt-5 max-w-[40rem] text-[1.1rem] text-mist">
              Jam i hapur për punë me kohë të plotë, në distancë ose në Tiranë, dhe për bashkëpunim në distancë në projekte. Punoj me
              .NET, Azure, React, Next.js dhe TypeScript, me teste dhe CI që nga commit-i i parë.
            </p>
            <div data-reveal className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/sq/punesim" data-magnetic="0.3" className="btn-primary text-lg">
                Më punëso
              </Link>
              <Link href="/sq/kontakt" data-magnetic="0.2" className="btn-ghost text-lg">
                Kontakt
              </Link>
            </div>
          </div>
        </section>
      </Suspense>
    </Page>
  )
}
