import Link from "next/link"
import { Globe } from "@/components/globe"
import { Seal } from "@/components/holo-card"

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-title" data-play>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -left-[20rem] -top-[24rem] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(closest-side,rgb(139_108_255/0.2),transparent)]" />
        <div className="absolute -right-[18rem] top-[6%] h-[64rem] w-[64rem] rounded-full bg-[radial-gradient(closest-side,rgb(76_141_255/0.17),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_bottom,transparent,#03050c)]" />
      </div>

      <div className="shell grid items-center gap-y-6 pb-14 pt-32 min-[32.5rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] min-[32.5rem]:gap-x-4 min-[32.5rem]:pb-16 min-[32.5rem]:pt-28 min-[43.75rem]:min-h-[100svh] min-[43.75rem]:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] min-[43.75rem]:gap-x-8 min-[43.75rem]:pb-20">
        {/* Everything in this column is in the server HTML and visible from the first paint: no fade-ins. */}
        <div data-hero-out="-22" className="relative z-10 min-w-0">
          <Link
            href="/hire"
            className="glass hero-rise group inline-flex w-fit items-center gap-3 rounded-full py-2 pl-3 pr-4 text-[0.9rem] text-mist transition-colors hover:text-white"
          >
            <span className="live-dot h-2.5 w-2.5" />
            <span>
              Available for full-time roles<span className="hidden lg:inline">, remote or in Tirana</span>
            </span>
            <span className="text-cyan transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
              ›
            </span>
          </Link>

          <h1 id="hero-title" className="mt-8">
            <span className="display lit hero-rise block [--d:0.05s] text-[clamp(3.1rem,12.5vw,5.6rem)] min-[32.5rem]:text-[clamp(2.8rem,10vw,4.4rem)] min-[43.75rem]:text-[clamp(3rem,7.6vw,4.8rem)] lg:text-[clamp(3.6rem,6vw,6.4rem)]">
              Arkel Lahi
            </span>
            <span className="sr-only">, </span>
            <span className="heading hero-rise mt-4 block [--d:0.1s] max-w-[18ch] text-[clamp(1.55rem,5.6vw,2.2rem)] text-ink min-[43.75rem]:text-[clamp(1.6rem,3vw,2.5rem)]">
              Software engineer in Tirana, Albania
            </span>
          </h1>

          <p className="hero-rise mt-4 text-[1.02rem] font-[600] text-cyan [--d:0.14s] [font-stretch:108%]">Software engineer by day, game developer by night.</p>

          <p className="hero-rise mt-5 max-w-[36rem] [--d:0.18s] text-[clamp(1.05rem,1.45vw,1.25rem)] leading-relaxed text-mist min-[32.5rem]:max-w-[90%] min-[43.75rem]:max-w-[36rem]">
            I&apos;m Arkel Lahi, an Albanian software engineer based in Tirana. I build web applications, cloud integrations
            and AI-powered solutions using .NET, Azure, React, Next.js and TypeScript. I&apos;m available for full-time
            opportunities and remote collaboration.
          </p>

          <div className="hero-rise mt-8 flex flex-wrap items-center gap-4 [--d:0.24s]">
            <Link href="/work" data-magnetic="0.3" className="btn-primary text-lg">
              View my work
            </Link>
            <Link href="/hire" data-magnetic="0.2" className="btn-ghost text-lg">
              Hire me
            </Link>
          </div>

          <Link href="/credentials" className="hero-rise group mt-10 flex w-fit items-center [--d:0.3s] gap-3.5 rounded-2xl py-1 pr-2 text-left">
            <Seal className="h-11 w-11 shrink-0 transition-transform duration-700 group-hover:rotate-[20deg]" />
            <span className="leading-snug">
              <span className="block text-[0.98rem] font-[650] text-ink">View credentials: Microsoft Certified in Azure AI</span>
              <span className="block text-balance text-[0.86rem] text-dim transition-colors group-hover:text-mist">
                AI-200 and AI-103, verified on Microsoft Learn
              </span>
            </span>
          </Link>
        </div>

        <div data-hero-out="12" className="relative mx-auto aspect-square w-full max-w-[34rem] min-[32.5rem]:max-w-none">
          <Globe className="absolute left-1/2 top-1/2 aspect-square w-[122%] -translate-x-1/2 -translate-y-1/2 min-[32.5rem]:w-[215%] min-[43.75rem]:w-[min(132%,88svh)]" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 hidden justify-center lg:flex" aria-hidden="true">
        <span className="relative h-12 w-px overflow-hidden bg-[rgb(140_165_255/0.18)]">
          <span className="absolute inset-x-0 top-0 h-5 animate-scan bg-[linear-gradient(to_bottom,transparent,#58e6ff)]" />
        </span>
      </div>
    </section>
  )
}
