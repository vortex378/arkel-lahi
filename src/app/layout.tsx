import type { Metadata, Viewport } from "next"
import "@fontsource-variable/mona-sans/wdth.css"
import "@fontsource-variable/geist-mono"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { MotionManager } from "@/components/motion-manager"
import { Interactions } from "@/components/interactions"
import { ScrollProgress } from "@/components/scroll-progress"
import { CursorLabel } from "@/components/cursor-label"
import { Intro } from "@/components/intro"
import { SitePreview } from "@/components/site-preview"
import { ScrollHud } from "@/components/scroll-hud"
import { game, microsoftCerts, person } from "@/content/site"

const description =
  "Arkel Lahi is an Albanian software engineer and game developer in Tirana, building fast, secure web apps and the mobile racing game Nightshift Legends. Microsoft Certified in Azure AI (AI-200, AI-103) and 3rd place in AKSK's National Cybersecurity Marathon 2025."

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: {
    default: "Arkel Lahi — Albanian software engineer and game developer, Microsoft Certified, 3rd place AKSK Cybersecurity Marathon",
    template: "%s — Arkel Lahi",
  },
  description,
  applicationName: "Arkel Lahi",
  authors: [{ name: person.name, url: person.site }],
  keywords: [
    "Arkel Lahi",
    "software engineer",
    "full-stack developer",
    "game developer",
    "Albanian game developer",
    "game developer Albania",
    "game tester",
    "Nightshift Legends",
    "Unity",
    "Next.js",
    "TypeScript",
    ".NET",
    "Azure AI",
    "AI-200",
    "AI-103",
    "Tirana",
    "Albania",
    "AKSK",
    "National Cybersecurity Marathon",
  ],
  alternates: { canonical: "/" },
  // Search Console ownership for https://www.arkellahi.com/
  verification: {
    google: "MM4x4jpmcs4Y2ZoXoH_ijo24paHW_KwZvsJ7zlv-Srw",
    other: { "msvalidate.01": "98FD32F316154C152482E4FD04632545" },
  },
  openGraph: {
    type: "profile",
    url: person.site,
    siteName: "Arkel Lahi",
    title: "Arkel Lahi — Albanian software engineer and game developer",
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Arkel Lahi — Albanian software engineer and game developer", description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#03050c",
  colorScheme: "dark",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: person.site,
  description: "Albanian software engineer and game developer in Tirana, building the mobile racing game Nightshift Legends.",
  jobTitle: ["Full-Stack Software Engineer", "Game Developer"],
  nationality: { "@type": "Country", name: "Albania" },
  award: "3rd place, National Cybersecurity Marathon 2025 (AKSK, student category)",
  knowsAbout: [
    "Software engineering",
    "Web development",
    "Game development",
    "Game testing",
    "Unity",
    "Mobile games",
    "Artificial intelligence",
    "Microsoft Azure",
    "Cybersecurity",
    "Computer networks",
  ],
  subjectOf: { "@type": "VideoGame", name: game.name, url: `${person.site}/${game.slug}` },
  address: { "@type": "PostalAddress", addressLocality: "Tirana", addressCountry: "AL" },
  sameAs: [person.linkedin, person.github, person.githubAlt, person.githubLegacy, person.microsoftLearn],
  hasCredential: microsoftCerts.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: `Microsoft Certified: ${c.name}`,
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: "Microsoft" },
    url: c.verifyUrl,
  })),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-svh flex-col">
        {/* Marks that JavaScript runs, so reveal animations can start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Intro />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll />
        <MotionManager />
        <Interactions />
        <ScrollProgress />
        <CursorLabel />
        <SitePreview />
        <ScrollHud />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  )
}
