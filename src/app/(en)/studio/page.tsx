import type { Metadata } from "next"
import type { CSSProperties } from "react"
import { Page } from "@/components/page"
import { PageHero } from "@/components/page-hero"
import { studio, whatsappLink, person } from "@/content/site"
import { LiveSiteList } from "@/components/live-sites"
import { ProcessRow } from "@/components/process-row"
import { glowBox } from "@/lib/glow"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbNode, ids, pageMeta, site, webPageNode } from "@/lib/seo"

const description =
  "BlueGrid is Arkel Lahi's web studio in Tirana: fast websites, booking, online stores and AI features for businesses in Albania, with live examples."

export const metadata: Metadata = pageMeta({ title: "BlueGrid: websites for businesses in Albania", description, path: "/studio" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Studio", path: "/studio" },
]

const offerTints = ["88 230 255", "255 194 75", "139 108 255", "76 141 255"]

export default function StudioPage() {
  const message = "Hi Arkel, I'd like a website for my business. Here's what we do:"
  return (
    <Page>
      <JsonLd
        nodes={[
          {
            ...webPageNode({ path: "/studio", name: "BlueGrid", description, locale: "en" }),
            mainEntity: {
              "@type": "Organization",
              "@id": `${site}/studio#bluegrid`,
              name: studio.name,
              url: `${site}/studio`,
              founder: { "@id": ids.person },
              areaServed: { "@type": "Country", name: "Albania" },
              sameAs: ["https://www.instagram.com/bluegrid_al"],
            },
          },
          breadcrumbNode(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        kicker={`${studio.name}, ${studio.instagramHandle}`}
        word="BlueGrid"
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
        <ul className="mt-12 grid gap-5 [perspective:1200px] sm:grid-cols-2">
          {studio.offers.map((o, i) => (
            <li key={o.title} data-rise className="spot relative overflow-hidden p-8 md:p-10" style={{ "--spot-color": offerTints[i] } as CSSProperties}>
              <div aria-hidden="true" className="pointer-events-none" style={glowBox(offerTints[i], 0.17, "21rem", { right: "-8.5rem", top: "-8.5rem" })} />
              <h3 className="heading relative text-[1.8rem]">{o.title}</h3>
              <p className="relative mt-3 max-w-md text-mist">{o.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ProcessRow steps={studio.process} />

      <section className="shell py-16 md:py-32" aria-labelledby="clients">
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
