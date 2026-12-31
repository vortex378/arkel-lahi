import type { Metadata } from "next"
import Link from "next/link"
import { Page } from "@/components/page"
import { IntroPlayer, PlayGlyph } from "@/components/intro-player"
import { LoopVideo } from "@/components/loop-video"
import { Arrow } from "@/components/project-card"
import { game, person } from "@/content/site"
import { JsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { breadcrumbNode, ids, pageMeta, site, webPageNode } from "@/lib/seo"

const description = `${game.name} is a mobile street-racing game made in Albania by game developer Arkel Lahi, built in Unity. Watch the intro and trailer.`

const title = `${game.name}, a racing game by Albanian game developer Arkel Lahi`

// The game shares its own title art instead of the site-wide picture.
const gameImage = { url: "/media/nightshift-intro.jpg", width: 1600, height: 900, type: "image/jpeg", alt: `${game.name} title` }
const meta = pageMeta({ title, absoluteTitle: true, description, path: `/${game.slug}` })

export const metadata: Metadata = {
  ...meta,
  twitter: { ...meta.twitter, images: [gameImage] },
  openGraph: {
    type: "website",
    url: `/${game.slug}`,
    siteName: person.name,
    locale: "en_US",
    title: `${game.name}, by Arkel Lahi`,
    description,
    images: [gameImage],
    videos: [{ url: `${person.site}${game.intro.src}`, type: "video/mp4", width: 1920, height: 1080 }],
  },
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: game.name, path: `/${game.slug}` },
]

const gameNode = {
  "@type": "VideoGame",
  "@id": ids.game,
  name: game.name,
  url: `${site}/${game.slug}`,
  description: game.summary,
  genre: ["Racing", "Street racing"],
  gameLocation: { "@type": "Place", name: "A neon city inspired by Blloku, Tirana, Albania" },
  gamePlatform: ["iOS", "Android"],
  applicationCategory: "Game",
  operatingSystem: "iOS, Android",
  inLanguage: "en",
  countryOfOrigin: { "@type": "Country", name: "Albania" },
  creativeWorkStatus: "In development",
  author: { "@id": ids.person },
  trailer: {
    "@type": "VideoObject",
    name: `${game.name} intro`,
    description: `The opening intro of ${game.name}, a mobile racing game by Arkel Lahi.`,
    thumbnailUrl: `${site}${game.intro.poster}`,
    contentUrl: `${site}${game.intro.src}`,
    uploadDate: "2026-12-19",
    duration: `PT${game.intro.seconds}S`,
  },
}

export default function NightshiftLegendsPage() {
  return (
    <Page>
      <JsonLd nodes={[{ ...webPageNode({ path: `/${game.slug}`, name: title, description, locale: "en" }), mainEntity: { "@id": ids.game } }, gameNode, breadcrumbNode(crumbs)]} />

      <section className="nightshift relative isolate flex min-h-[100svh] items-end overflow-hidden" aria-labelledby="game-title">
        <LoopVideo eager src={game.loop.src} poster={game.loop.poster} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" className="ns-scrim ns-scrim-strong absolute inset-0 -z-10" />
        <div className="shell pb-[clamp(3.5rem,10svh,7rem)] pt-40">
          <Breadcrumbs crumbs={crumbs} className="hero-rise mb-8" />
          <p className="hero-rise text-[0.98rem] font-[600] text-[#ff7fb0]">
            {game.kind} by {person.name}
          </p>
          <h1 id="game-title" className="display ns-title hero-rise mt-4 [--d:0.07s] max-w-[10ch] text-[clamp(3.6rem,13vw,11rem)] text-white">
            {game.name}
          </h1>
          <p className="hero-rise mt-7 max-w-[38rem] [--d:0.14s] text-[clamp(1.08rem,1.5vw,1.3rem)] leading-relaxed text-[rgb(238_241_251/0.85)]">
            {game.summary}
          </p>
          <div className="btn-pair hero-rise mt-9 flex flex-wrap items-center gap-4 [--d:0.2s]">
            <IntroPlayer id="nightshift-intro" src={game.intro.src} poster={game.intro.poster} title={`${game.name} intro`} className="btn-night text-lg">
              <PlayGlyph />
              Watch the intro
            </IntroPlayer>
            <IntroPlayer
              id="nightshift-trailer"
              src={game.trailer.src}
              poster={game.trailer.poster}
              title={`${game.name} trailer`}
              className="btn-ghost text-lg"
            >
              <PlayGlyph />
              Watch the trailer
            </IntroPlayer>
          </div>
        </div>
      </section>

      <section className="shell grid gap-12 py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-20 md:py-36" aria-labelledby="maker">
        <div>
          <h2 id="maker" data-split className="heading max-w-[16ch] text-[clamp(2.3rem,4.6vw,4rem)]">
            Made in Tirana by an Albanian game developer.
          </h2>
          <p data-reveal className="mt-7 max-w-[36rem] text-[1.12rem] leading-relaxed text-mist">
            I&apos;m {person.name}, a software engineer and game developer. On {game.name} I do the design, the code and the
            playtesting, lap after lap. Its first chapter is a rain-soaked neon city inspired by Tirana&apos;s Blloku.
          </p>
          <div data-reveal className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact" data-magnetic="0.2" className="btn-primary">
              Talk to me
            </Link>
            <Link href="/work" className="btn-ghost">
              See my software work
            </Link>
          </div>
        </div>
        <dl data-reveal className="self-end border-t border-[rgb(255_92_152/0.28)]">
          {game.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-[rgb(140_165_255/0.14)] py-4">
              <dt className="text-dim">{f.label}</dt>
              <dd className="text-right font-[600] text-ink">{f.value}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-6 border-b border-[rgb(140_165_255/0.14)] py-4">
            <dt className="text-dim">My role</dt>
            <dd className="text-right font-[600] text-ink">{game.role}</dd>
          </div>
        </dl>
      </section>

      <section className="shell pb-24 md:pb-32" aria-labelledby="built">
        <h2 id="built" data-split className="heading text-[clamp(2.3rem,4.6vw,4rem)]">
          How it&apos;s built
        </h2>
        <ol className="mt-12 grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
          {game.build.map((b) => (
            <li key={b.title} data-rise className="build-card relative overflow-hidden rounded-[1.4rem] p-7">
              <h3 className="heading text-[1.5rem] text-white">{b.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-mist">{b.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell pb-24 md:pb-32" aria-label="Watch">
        <IntroPlayer
          id="nightshift-intro-card"
          src={game.intro.src}
          poster={game.intro.poster}
          title={`${game.name} intro`}
          cursor="Play intro"
          className="group relative block w-full overflow-hidden rounded-[1.6rem] text-left"
        >
          <span className="relative block aspect-video">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={game.intro.poster}
              alt={`${game.name} title card`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(3_5_12/0.85),transparent_55%)]" />
            <span className="absolute bottom-0 left-0 flex items-center gap-4 p-6 md:p-10">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-void shadow-[0_0_50px_rgb(255_92_152/0.6)] transition-transform duration-500 group-hover:scale-110">
                <PlayGlyph className="h-5 w-5 translate-x-px" />
              </span>
              <span>
                <span className="block text-[1.35rem] font-[700] text-white">The intro</span>
                <span className="block text-mist">{game.intro.seconds} seconds, sound on</span>
              </span>
            </span>
          </span>
        </IntroPlayer>
        <Link href="/" className="mt-10 inline-flex items-center gap-2 text-mist transition-colors hover:text-white">
          <Arrow className="-rotate-[135deg]" />
          Back to home
        </Link>
      </section>
    </Page>
  )
}
