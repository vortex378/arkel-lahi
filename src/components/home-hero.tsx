import Link from "next/link"
import { LightField } from "@/components/light-field"
import { Seal } from "@/components/holo-card"
import { microsoftCerts } from "@/content/site"

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10">
        <LightField />
      </div>

      <div className="shell flex flex-1 flex-col justify-center pb-28 pt-36 md:pb-32">
        <Link
          href="/contact#hire"
          data-reveal
          className="glass group inline-flex w-fit items-center gap-3 rounded-full py-2 pl-2.5 pr-4 text-[0.9rem] text-mist transition-colors hover:text-white"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-live animate-pulse-live" />
          </span>
          <span>
            Available for full-time roles<span className="hidden sm:inline">, remote or in Tirana</span>
          </span>
          <span className="text-cyan transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
            ›
          </span>
        </Link>

        <h1 id="hero-title" data-split="now" data-delay="0.15" className="display lit mt-8 max-w-[13ch] text-[clamp(3.2rem,7vw,7.6rem)]">
          Full-stack software engineer.
        </h1>

        <p data-reveal className="mt-8 max-w-[40rem] text-[clamp(1.15rem,1.7vw,1.45rem)] leading-relaxed text-mist">
          I&apos;m Arkel Lahi. I build fast, secure web apps and AI features with Next.js, TypeScript, .NET and Azure, from the
          database to the last pixel.
        </p>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/work" data-magnetic="0.3" className="btn-primary text-lg">
            See my work
          </Link>
          <Link href="/contact#hire" data-magnetic="0.2" className="btn-ghost text-lg">
            Hire me
          </Link>
        </div>

        <ul data-reveal className="mt-14 flex flex-wrap gap-3" aria-label="Certifications">
          {microsoftCerts.map((c) => (
            <li key={c.credentialId}>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-4 transition-[border-color,box-shadow] duration-500 hover:border-[rgb(88_230_255/0.5)] hover:shadow-[0_0_40px_-10px_rgb(88_230_255/0.7)]"
              >
                <Seal className="h-9 w-9" />
                <span className="leading-tight">
                  <span className="block text-[0.75rem] text-dim">Microsoft Certified, {c.exam}</span>
                  <span className="block text-[0.92rem] font-[600]">{c.name}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center" aria-hidden="true">
        <div className="flex flex-col items-center gap-3 text-[0.75rem] text-dim">
          Scroll
          <span className="relative h-12 w-px overflow-hidden bg-[rgb(140_165_255/0.2)]">
            <span className="absolute inset-x-0 top-0 h-5 animate-scan bg-[linear-gradient(to_bottom,transparent,#58e6ff)]" />
          </span>
        </div>
      </div>
    </section>
  )
}
