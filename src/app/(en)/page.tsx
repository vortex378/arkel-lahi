import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { HomeHero } from "@/components/home-hero"
import { Marquee } from "@/components/marquee"
import { HorizontalGallery } from "@/components/horizontal-gallery"
import { ProjectCard, Arrow } from "@/components/project-card"
import { HoloCard } from "@/components/holo-card"
import { CodeVisual, ChatVisual, ShieldVisual, PipelineVisual } from "@/components/capability-visuals"
import { award, capabilities, courseCerts, liveSitesFor, microsoftCerts, otherCerts, projects, stackMarquee, studio, transcriptUrl } from "@/content/site"
import { glowBox } from "@/lib/glow"
import { NightshiftChapter } from "@/components/nightshift-chapter"
import { LiveSiteList } from "@/components/live-sites"
import { ExperienceSection } from "@/components/experience"
import { JournalList } from "@/components/journal-list"
import { JsonLd } from "@/components/json-ld"
import { ids, pageMeta, webPageNode } from "@/lib/seo"

const description =
  "Albanian software engineer based in Tirana specializing in .NET, Azure, React, Next.js and AI applications. Explore my projects, certifications and availability."

export const metadata: Metadata = pageMeta({
  title: "Arkel Lahi | Software Engineer in Tirana, Albania",
  absoluteTitle: true,
  description,
  path: "/",
  type: "profile",
})

const spot = (rgb: string) => ({ "--spot-color": rgb }) as CSSProperties

// Proof points beyond the two Microsoft cards, each linking to where it can be checked.
const proof = [
  { title: "3rd place, National Cybersecurity Marathon 2025", source: "AKSK official results", href: award.sources[0].href },
  { title: `${otherCerts.filter((c) => c.issuer === "HackerRank").length} HackerRank certificates`, source: "Including Software Engineer (role)", href: "https://www.hackerrank.com/certificates/5450e4a1f617" },
  { title: "Microsoft Learn transcript", source: "Exams AI-200 and AI-103", href: transcriptUrl },
]

const specializations = [
  { href: "/dotnet-azure-developer", label: ".NET and Azure" },
  { href: "/full-stack-developer", label: "Full-stack development" },
  { href: "/ai-development", label: "AI development" },
  { href: "/web-development", label: "Web development" },
]

export default function Home() {
  // Order: who I am, proof, work, expertise, client sites, history, the game, the journal, hiring.
  // Each section below the hero is its own Suspense boundary, so React can hydrate them in small slices.
  return (
    <Page>
      <JsonLd
        nodes={[{ ...webPageNode({ type: "ProfilePage", path: "/", name: "Arkel Lahi | Software Engineer in Tirana, Albania", description, locale: "en" }), mainEntity: { "@id": ids.person } }]}
      />
      <HomeHero />

      <Suspense>
      {/* Trust: certifications and other proof */}
      <section className="cv-auto relative isolate overflow-hidden py-16 md:py-40" aria-labelledby="creds">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 -z-10" data-play>
          <span className="aurora-a" />
          <span className="aurora-b" />
          <span className="aurora-c" />
        </div>
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="creds" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
                Microsoft Certified in Azure AI.
              </h2>
              <p data-reveal className="mt-5 max-w-xl text-mist">
                Two associate certifications earned in September 2026, plus {otherCerts.length + courseCerts.length} more from
                HackerRank, Tirana Center of Technology and Udemy. Click a card to verify it on Microsoft Learn.
              </p>
            </div>
            <Link data-reveal href="/credentials" className="btn-ghost">
              All {microsoftCerts.length + otherCerts.length + courseCerts.length} credentials
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-5 md:mt-14 md:gap-6 md:grid-cols-2">
            {microsoftCerts.map((c) => (
              <div key={c.credentialId} data-reveal className="min-w-0">
                <HoloCard cert={c} />
              </div>
            ))}
          </div>
          {/* More proof, each with its public source */}
          <ul className="mt-10 grid gap-x-8 gap-y-5 border-t border-[rgb(140_165_255/0.14)] pt-8 sm:grid-cols-3">
            {proof.map((p) => (
              <li key={p.title} data-reveal>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block font-[650] text-ink transition-colors group-hover:text-cyan">{p.title}</span>
                  <span className="mt-1 block text-[0.92rem] text-dim">{p.source}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </Suspense>

      <Suspense>
      {/* Work */}
      <HorizontalGallery
        header={
          <>
            <h2 data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              Products with live demos and open code.
            </h2>
            <Link data-reveal href="/work" className="btn-ghost">
              All projects
            </Link>
          </>
        }
      >
        {projects.map((p) => (
          <div key={p.slug} className="w-[86vw] shrink-0 snap-center sm:w-[60vw] lg:w-[min(46vw,40rem)]">
            <ProjectCard project={p} lazyVisual />
          </div>
        ))}
      </HorizontalGallery>
      </Suspense>

      <Suspense>
      <Marquee items={stackMarquee} />

      {/* Expertise */}
      <section className="shell cv-auto py-16 md:py-36" aria-labelledby="build" data-play>
        <h2 id="build" data-split className="heading max-w-[20ch] text-[clamp(2.4rem,5vw,4.4rem)]">
          From the database to the last pixel, with AI where it helps.
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-6">
          <article data-reveal className="spot min-w-0 p-6 md:col-span-4 md:p-9">
            <h3 className="heading text-[1.7rem]">{capabilities[0].title}</h3>
            <p className="mt-3 max-w-xl text-mist">{capabilities[0].body}</p>
            <div className="mt-8">
              <CodeVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-6 md:col-span-2 md:p-9" style={spot("139 108 255")}>
            <h3 className="heading text-[1.7rem]">{capabilities[1].title}</h3>
            <p className="mt-3 text-mist">{capabilities[1].body}</p>
            <div className="mt-8">
              <ChatVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-6 md:col-span-3 md:p-9" style={spot("60 227 138")}>
            <h3 className="heading text-[1.7rem]">{capabilities[2].title}</h3>
            <p className="mt-3 text-mist">{capabilities[2].body}</p>
            <div className="mt-8">
              <ShieldVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-6 md:col-span-3 md:p-9" style={spot("76 141 255")}>
            <h3 className="heading text-[1.7rem]">{capabilities[3].title}</h3>
            <p className="mt-3 text-mist">{capabilities[3].body}</p>
            <div className="mt-8">
              <PipelineVisual />
            </div>
          </article>
        </div>
        <nav aria-label="Specializations" className="pill-grid mt-9 md:mt-12">
          {specializations.map((l) => (
            <Link key={l.href} href={l.href} data-reveal className="btn-ghost">
              {l.label}
            </Link>
          ))}
        </nav>
      </section>
      </Suspense>

      <Suspense>
      {/* Live sites */}
      <section className="shell cv-auto py-16 md:py-36" aria-labelledby="live">
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end">
          <h2 id="live" data-split className="heading max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">
            Live on the web right now.
          </h2>
          <p data-reveal className="max-w-[30rem] text-mist md:justify-self-end">
            Sites I built or rebuilt for businesses in Albania and for game communities, plus many more I&apos;ve fixed, sped
            up and brought back online.
          </p>
        </div>
        <h3 data-reveal className="mt-10 md:mt-16 text-[0.95rem] font-[600] text-mist">Businesses</h3>
        <div className="mt-4">
          <LiveSiteList sites={liveSitesFor("business")} />
        </div>
        <h3 data-reveal className="mt-10 md:mt-14 text-[0.95rem] font-[600] text-mist">Game communities</h3>
        <div className="mt-4">
          <LiveSiteList sites={liveSitesFor("gaming")} />
        </div>
      </section>
      </Suspense>

      <Suspense>
      <ExperienceSection />
      </Suspense>

      <Suspense>
      <NightshiftChapter />
      </Suspense>

      <Suspense>
        {/* Journal */}
        <section className="shell cv-auto py-16 md:py-36" aria-labelledby="articles">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="articles" data-split className="heading max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              Engineering notes.
            </h2>
            <Link data-reveal href="/engineering" className="btn-ghost">
              All articles
            </Link>
          </div>
          <div className="mt-9 md:mt-12">
            <JournalList limit={3} />
          </div>
        </section>
      </Suspense>

      <Suspense>
      {/* Hiring */}
      <section className="shell cv-auto py-16 md:py-36" aria-labelledby="hire-cta">
        <div className="spot relative overflow-hidden p-6 md:p-14" style={spot("88 230 255")}>
          <div aria-hidden="true" className="pointer-events-none" style={glowBox("88 230 255", 0.18, "34rem", { right: "-12rem", top: "-14rem" })} />
          <h2 id="hire-cta" data-split className="heading max-w-[20ch] text-[clamp(2.2rem,4.6vw,4rem)]">
            Hiring a software engineer?
          </h2>
          <p data-reveal className="mt-5 max-w-[40rem] text-[1.1rem] text-mist">
            I&apos;m open to full-time roles, remote or in Tirana, and to remote collaboration on projects. I work across .NET,
            Azure, React, Next.js and TypeScript, with tests and CI from the first commit.
          </p>
          <div data-reveal className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/hire" data-magnetic="0.3" className="btn-primary text-lg">
              Hire me
            </Link>
            <Link href="/contact" data-magnetic="0.2" className="btn-ghost text-lg">
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Beyond the code */}
      <section className="shell cv-auto pb-16 md:pb-36" aria-label="More about me">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/about" data-reveal className="spot group relative overflow-hidden p-6 md:p-10" style={spot("255 122 69")}>
            <div aria-hidden="true" className="pointer-events-none" style={glowBox("255 122 69", 0.22, "26rem", { right: "-10rem", top: "-10rem" })} />
            <h2 className="heading text-[clamp(1.9rem,3.2vw,2.8rem)]">Officer cadet in cyber, networks and AI intelligence.</h2>
            <p className="mt-4 max-w-md text-mist">
              At Albania&apos;s Armed Forces Academy, graduating in 2027, and 3rd place in the National Cybersecurity Marathon 2025.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-[620]">
              <span className="link-glow">Read about me</span>
              <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link href="/studio" data-reveal className="spot group relative overflow-hidden p-6 md:p-10" style={spot("255 194 75")}>
            <div aria-hidden="true" className="pointer-events-none" style={glowBox("255 194 75", 0.17, "26rem", { right: "-10rem", top: "-10rem" })} />
            <h2 className="heading text-[clamp(1.9rem,3.2vw,2.8rem)]">Need a website? {studio.name} builds them.</h2>
            <p className="mt-4 max-w-md text-mist">Websites, booking and online stores for businesses in Albania and beyond.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-[620]">
              <span className="link-glow">See the studio</span>
              <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>
      </Suspense>

    </Page>
  )
}
