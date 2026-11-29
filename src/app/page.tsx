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
import { glowBox } from "@/lib/glow"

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
