import Link from "next/link"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { HomeHero } from "@/components/home-hero"
import { Marquee } from "@/components/marquee"
import { HorizontalGallery } from "@/components/horizontal-gallery"
import { ProjectCard, Arrow } from "@/components/project-card"
import { HoloCard } from "@/components/holo-card"
import { CodeVisual, ChatVisual, ShieldVisual, PipelineVisual } from "@/components/capability-visuals"
import { capabilities, microsoftCerts, projects, stackMarquee, studio } from "@/content/site"

const spot = (rgb: string) => ({ "--spot-color": rgb }) as CSSProperties

export default function Home() {
  return (
    <Page>
      <HomeHero />

      <Marquee items={stackMarquee} />

      {/* Work */}
      <HorizontalGallery
        header={
          <>
            <div>
              <p data-reveal className="kicker">
                Selected work
              </p>
              <h2 data-split className="heading mt-5 max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
                Products with live demos and open code.
              </h2>
            </div>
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

      {/* What I build */}
      <section className="shell py-24 md:py-36" aria-labelledby="build">
        <p data-reveal className="kicker">
          What I build
        </p>
        <h2 id="build" data-split className="heading mt-5 max-w-[20ch] text-[clamp(2.4rem,5vw,4.4rem)]">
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
      <section className="relative isolate overflow-hidden py-24 md:py-36" aria-labelledby="creds">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(76_141_255/0.22),transparent)] blur-2xl" />
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal className="kicker">
                Verified credentials
              </p>
              <h2 id="creds" data-split className="heading mt-5 max-w-[18ch] text-[clamp(2.4rem,5vw,4.4rem)]">
                Microsoft Certified in Azure AI.
              </h2>
              <p data-reveal className="mt-5 max-w-xl text-mist">
                Two associate certifications earned in September 2026. Click a card to verify it on Microsoft Learn.
              </p>
            </div>
            <Link data-reveal href="/credentials" className="btn-ghost">
              All credentials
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
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/20 blur-[80px]" />
            <p className="kicker">Beyond the code</p>
            <h2 className="heading mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">Second Lieutenant, cyber, networks and AI intelligence.</h2>
            <p className="mt-4 max-w-md text-mist">
              Officer in the Albanian Armed Forces, and 3rd place in Albania&apos;s National Cybersecurity Marathon 2025.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-[620]">
              <span className="link-glow">Read about me</span>
              <Arrow className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link href="/studio" data-reveal className="spot group relative overflow-hidden p-8 md:p-10" style={spot("255 194 75")}>
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[rgb(255_194_75/0.16)] blur-[80px]" />
            <p className="kicker">For businesses</p>
            <h2 className="heading mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">Need a website? {studio.name} builds them.</h2>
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
