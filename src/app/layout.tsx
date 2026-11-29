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
import { microsoftCerts, person } from "@/content/site"

const description =
  "Arkel Lahi is a full-stack software engineer in Tirana, Albania. Microsoft Certified in Azure AI (AI-200, AI-103) and 3rd place in AKSK's National Cybersecurity Marathon 2025. Builds fast, secure web apps and AI features."

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: {
    default: "Arkel Lahi — Software engineer, Microsoft Certified, 3rd place AKSK Cybersecurity Marathon",
    template: "%s — Arkel Lahi",
  },
  description,
  applicationName: "Arkel Lahi",
  authors: [{ name: person.name, url: person.site }],
  keywords: ["Arkel Lahi", "software engineer", "full-stack developer", "Next.js", "TypeScript", ".NET", "Azure AI", "AI-200", "AI-103", "Tirana", "Albania", "AKSK", "National Cybersecurity Marathon"],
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
    title: "Arkel Lahi — Full-stack software engineer",
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Arkel Lahi — Full-stack software engineer", description },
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
  jobTitle: "Full-Stack Software Engineer",
  award: "3rd place, National Cybersecurity Marathon 2025 (AKSK, student category)",
  knowsAbout: ["Software engineering", "Web development", "Artificial intelligence", "Microsoft Azure", "Cybersecurity", "Computer networks"],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll />
        <MotionManager />
        <Interactions />
        <ScrollProgress />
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
