import type { Metadata } from "next"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { studio, whatsappLink, person } from "@/content/site"
import { LiveSiteList } from "@/components/live-sites"
import { glow, glowBox } from "@/lib/glow"

export const metadata: Metadata = {
  title: "Studio",
  description: "BlueGrid by Arkel Lahi builds websites, booking, online stores and AI features for businesses in Albania and beyond.",
  alternates: { canonical: "/studio" },
}

const offerTints = ["88 230 255", "255 194 75", "139 108 255", "76 141 255"]

export default function StudioPage() {
  const message = "Hi Arkel, I'd like a website for my business. Here's what we do:"
  return (
    <Page>
      <PageHero
        kicker={`${studio.name}, ${studio.instagramHandle}`}
        title="Websites that win you customers."
        lead={`I run ${studio.name}, a small studio in Tirana. We build sites that are clear, fast on phones and easy to contact you from, in Albanian, English or both.`}
        tone="ember"
      >
        <div data-reveal className="mt-10 flex flex-wrap gap-4">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" data-magnetic="0.3" className="btn-primary text-lg">
            Message me on WhatsApp
          </a>
          <a href={person.instagramStudio} target="_blank" rel="noopener noreferrer" data-magnetic="0.2" className="btn-ghost text-lg">
            See {studio.instagramHandle}
          </a>
        </div>
      </PageHero>

      <section className="shell pb-24 md:pb-32" aria-labelledby="offers">
        <h2 id="offers" data-split className="heading text-[clamp(2.4rem,5vw,4.2rem)]">
          What we build
        </h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {studio.offers.map((o, i) => (
            <li key={o.title} data-reveal className="spot relative overflow-hidden p-8 md:p-10" style={{ "--spot-color": offerTints[i] } as CSSProperties}>
              <div aria-hidden="true" className="pointer-events-none" style={glowBox(offerTints[i], 0.17, "21rem", { right: "-8.5rem", top: "-8.5rem" })} />
              <h3 className="heading relative text-[1.8rem]">{o.title}</h3>
              <p className="relative mt-3 max-w-md text-mist">{o.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden border-y border-[rgb(140_165_255/0.12)] bg-[rgb(6_10_23/0.6)]" aria-labelledby="process">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -top-[7.5rem] -z-10 h-[35rem] w-[75rem] -translate-x-1/2" style={{ background: glow("76 141 255", 0.16) }} />
        <div className="shell py-24 md:py-32">
          <h2 id="process" data-split className="heading text-[clamp(2.4rem,5vw,4.2rem)]">
            How it works
          </h2>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-[linear-gradient(90deg,#58e6ff,#8b6cff,transparent)] opacity-60 md:block" />
            {studio.process.map((step, i) => (
              <li key={step.title} data-reveal className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[rgb(88_230_255/0.45)] bg-void text-xl font-[800] text-cyan shadow-[0_0_30px_-6px_rgb(88_230_255/0.8)] [font-stretch:115%]">
                  {i + 1}
                </span>
                <h3 className="heading mt-6 text-[1.6rem]">{step.title}</h3>
                <p className="mt-3 text-mist">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-24 md:py-32" aria-labelledby="clients">
        <h2 id="clients" data-split className="heading text-[clamp(2.4rem,5vw,4.2rem)]">
          Live client sites
        </h2>
        <p data-reveal className="mt-5 max-w-xl text-mist">
          Built or rebuilt by me and live today, plus many more sites I&apos;ve fixed, sped up and brought back online.
        </p>
        <div className="mt-10">
          <LiveSiteList sites={studio.clients} />
        </div>
      </section>
    </Page>
  )
}
