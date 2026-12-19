import Link from "next/link"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { HomeHero } from "@/components/home-hero"
import { Marquee } from "@/components/marquee"
import { HorizontalGallery } from "@/components/horizontal-gallery"
import { ProjectCard, Arrow } from "@/components/project-card"
import { HoloCard } from "@/components/holo-card"
import { CodeVisual, ChatVisual, ShieldVisual, PipelineVisual } from "@/components/capability-visuals"
import { capabilities, courseCerts, liveSitesFor, microsoftCerts, otherCerts, projects, stackMarquee, studio } from "@/content/site"
import { glowBox } from "@/lib/glow"
import { NightshiftChapter } from "@/components/nightshift-chapter"
import { LiveSiteList } from "@/components/live-sites"

const spot = (rgb: string) => ({ "--spot-color": rgb }) as CSSProperties

export default function Home() {
  return (
    <Page>
      <HomeHero />

      <Marquee items={stackMarquee} />

      <NightshiftChapter />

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
            <ProjectCard project={p} />
          </div>
        ))}
      </HorizontalGallery>

      {/* Live sites */}
      <section className="shell py-24 md:py-36" aria-labelledby="live">
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end">
          <h2 id="live" data-split className="heading max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">
            Live on the web right now.
          </h2>
          <p data-reveal className="max-w-[30rem] text-mist md:justify-self-end">
            Sites I built or rebuilt for businesses in Albania and for game communities, plus many more I&apos;ve fixed, sped
            up and brought back online.
          </p>
        </div>
        <h3 data-reveal className="mt-16 text-[0.95rem] font-[600] text-mist">Businesses</h3>
        <div className="mt-4">
          <LiveSiteList sites={liveSitesFor("business")} />
        </div>
        <h3 data-reveal className="mt-14 text-[0.95rem] font-[600] text-mist">Game communities</h3>
        <div className="mt-4">
          <LiveSiteList sites={liveSitesFor("gaming")} />
        </div>
      </section>

      {/* What I build */}
      <section className="shell py-24 md:py-36" aria-labelledby="build" data-play>
        <h2 id="build" data-split className="heading max-w-[20ch] text-[clamp(2.4rem,5vw,4.4rem)]">
          From the database to the last pixel, with AI where it helps.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          <article data-reveal className="spot min-w-0 p-7 md:col-span-4 md:p-9">
            <h3 className="heading text-[1.7rem]">{capabilities[0].title}</h3>
            <p className="mt-3 max-w-xl text-mist">{capabilities[0].body}</p>
            <div className="mt-8">
              <CodeVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-7 md:col-span-2 md:p-9" style={spot("139 108 255")}>
            <h3 className="heading text-[1.7rem]">{capabilities[1].title}</h3>
            <p className="mt-3 text-mist">{capabilities[1].body}</p>
            <div className="mt-8">
              <ChatVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-7 md:col-span-3 md:p-9" style={spot("60 227 138")}>
            <h3 className="heading text-[1.7rem]">{capabilities[2].title}</h3>
            <p className="mt-3 text-mist">{capabilities[2].body}</p>
            <div className="mt-8">
              <ShieldVisual />
            </div>
          </article>
          <article data-reveal className="spot min-w-0 p-7 md:col-span-3 md:p-9" style={spot("76 141 255")}>
            <h3 className="heading text-[1.7rem]">{capabilities[3].title}</h3>
            <p className="mt-3 text-mist">{capabilities[3].body}</p>
            <div className="mt-8">
              <PipelineVisual />
            </div>
          </article>
        </div>
      </section>

      {/* Credentials */}
      <section className="relative isolate overflow-hidden py-28 md:py-40" aria-labelledby="creds">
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
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {microsoftCerts.map((c) => (
              <div key={c.credentialId} data-reveal className="min-w-0">
                <HoloCard cert={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond the code */}
      <section className="shell pb-24 md:pb-36" aria-label="More about me">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/about" data-reveal className="spot group relative overflow-hidden p-8 md:p-10" style={spot("255 122 69")}>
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
          <Link href="/studio" data-reveal className="spot group relative overflow-hidden p-8 md:p-10" style={spot("255 194 75")}>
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
    </Page>
  )
}
