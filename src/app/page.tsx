import Link from "next/link"
import { Hero } from "@/components/hero"
import { FeaturedCerts } from "@/components/cert-list"
import { ProjectList } from "@/components/project-list"
import { award, microsoftCerts, person, projects, studio } from "@/content/site"

export default function Home() {
  return (
    <>
      <Hero />

      {/* Two audiences, two clear paths. */}
      <section className="shell grid gap-px py-24 md:grid-cols-2 md:py-32" aria-label="Ways to work with me">
        <div className="md:pr-14">
          <h2 className="type-wide text-[length:var(--text-h2)]">For employers</h2>
          <p className="mt-5 measure text-ink-soft">
            An officer trained in cyber, networks and AI who also ships production software: business apps with roles
            and audit trails, AI features on Azure, and the tests and CI to back them.
          </p>
          <ul className="mt-8 space-y-3 text-lg">
            <li>
              <Link href="/service" className="link-map">
                Military service and award
              </Link>
            </li>
            <li>
              <Link href="/credentials" className="link-map">
                Certifications you can verify
              </Link>
            </li>
            <li>
              <Link href="/work" className="link-map">
                Projects with live demos and code
              </Link>
            </li>
          </ul>
        </div>
        <div className="mt-16 border-contour md:mt-0 md:border-l md:pl-14">
          <h2 className="type-wide text-[length:var(--text-h2)]">For businesses</h2>
          <p className="mt-5 measure text-ink-soft">
            Through {studio.name}, I build websites, booking and online stores for businesses in Albania and beyond —
            with AI features where they save you time.
          </p>
          <ul className="mt-8 space-y-3 text-lg">
            <li>
              <Link href="/studio" className="link-map">
                What I build and how it works
              </Link>
            </li>
            {studio.clients.slice(0, 2).map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-map">
                  {c.name}: {c.note.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Credentials */}
      <section className="shell pb-24 md:pb-32" aria-labelledby="home-creds">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="home-creds" className="type-wide text-[length:var(--text-h2)]">
              Microsoft Certified in Azure AI
            </h2>
            <p className="mt-4 measure text-ink-soft">Both earned in September 2026. Each one links to Microsoft&apos;s own verification page.</p>
          </div>
          <Link href="/credentials" className="btn-line">
            All credentials
          </Link>
        </div>
        <FeaturedCerts certs={microsoftCerts} />
      </section>

      {/* Service band */}
      <section className="on-night" aria-labelledby="home-service">
        <div className="shell grid gap-12 py-24 md:grid-cols-[1.2fr_1fr] md:py-32">
          <div>
            <p className="legend mb-5">Albanian Armed Forces</p>
            <h2 id="home-service" className="type-display text-[length:var(--text-h1)]">
              {person.rank}
            </h2>
            <p className="mt-6 measure text-paper/80 text-lg">
              Specializing in cyber, networks and AI intelligence. Trained at the Armed Forces Academy.
            </p>
            <Link href="/service" className="btn-line mt-8">
              Service record
            </Link>
          </div>
          <div className="self-end">
            <p className="type-display text-[clamp(5rem,12vw,9rem)] text-signal">3rd</p>
            <p className="type-wide mt-2 text-xl">National Cybersecurity Marathon 2025</p>
            <p className="mt-3 text-paper/75">
              Student category, final round on the SimSpace cyber range, representing the Armed Forces Academy.
            </p>
            <a href={award.sources[0].href} target="_blank" rel="noopener noreferrer" className="link-map mt-4 inline-block">
              Official results
            </a>
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="shell py-24 md:py-32" aria-labelledby="home-work">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 id="home-work" className="type-wide text-[length:var(--text-h2)]">
            Selected work
          </h2>
          <Link href="/work" className="btn-line">
            All projects
          </Link>
        </div>
        <ProjectList items={projects.slice(0, 3)} />
      </section>
    </>
  )
}
