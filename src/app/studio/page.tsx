import type { Metadata } from "next"
import { PageIntro } from "@/components/page-intro"
import { studio, whatsappLink, person } from "@/content/site"

export const metadata: Metadata = {
  title: "Studio",
  description:
    "BlueGrid by Arkel Lahi builds websites, booking, online stores and AI features for businesses in Albania and beyond.",
  alternates: { canonical: "/studio" },
}

export default function StudioPage() {
  const projectMessage = "Hi Arkel, I'd like a website for my business. Here's what we do:"
  return (
    <>
      <PageIntro
        seed={67}
        legend={`${studio.name}, ${studio.instagramHandle}`}
        title="Websites for businesses"
        lead={
          <>
            I run {studio.name}, a small studio in Tirana. We build sites that bring in customers: clear, fast on phones,
            easy to contact you from — in Albanian, English or both.
          </>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(projectMessage)} target="_blank" rel="noopener noreferrer" className="btn-signal">
            Message me on WhatsApp
          </a>
          <a href={person.instagramStudio} target="_blank" rel="noopener noreferrer" className="btn-line">
            See {studio.instagramHandle}
          </a>
        </div>
      </PageIntro>

      <section className="shell pb-24" aria-labelledby="offers">
        <h2 id="offers" className="type-wide mb-10 text-[length:var(--text-h2)]">
          What we build
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-[1.25rem] border border-contour/60 bg-contour/60 sm:grid-cols-2">
          {studio.offers.map((o) => (
            <li key={o.title} className="bg-paper p-7 md:p-9">
              <h3 className="type-wide text-2xl">{o.title}</h3>
              <p className="mt-3 text-ink-soft">{o.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-night" aria-labelledby="process">
        <div className="shell py-24 md:py-28">
          <h2 id="process" className="type-wide text-[length:var(--text-h2)]">
            How it works
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            {studio.process.map((step, i) => (
              <li key={step.title} className="border-t border-contour-night pt-6">
                <span className="type-display text-5xl text-signal" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="type-wide mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-paper/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-24" aria-labelledby="clients">
        <h2 id="clients" className="type-wide mb-6 text-[length:var(--text-h2)]">
          Live client sites
        </h2>
        <ul>
          {studio.clients.map((c) => (
            <li key={c.name} className="rule">
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-1 py-6 no-underline sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <span className="type-display text-[clamp(2rem,4.5vw,3.4rem)] transition-[font-stretch] duration-500 group-hover:[font-stretch:100%]">
                  {c.name}
                </span>
                <span className="text-ink-soft">
                  {c.note}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-28">
        <div className="flex flex-col gap-6 rounded-[1.25rem] bg-paper-deep p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <p className="type-wide text-[clamp(1.6rem,3vw,2.4rem)]">Tell me about your business.</p>
            <p className="mt-2 text-ink-soft">You&apos;ll get a written scope, price and date before any work starts.</p>
          </div>
          <a href={whatsappLink(projectMessage)} target="_blank" rel="noopener noreferrer" className="btn-signal self-start md:self-auto">
            Start on WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
