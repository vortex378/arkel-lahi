import type { Metadata, Viewport } from "next"
import "@fontsource-variable/archivo/wdth.css"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { microsoftCerts, person } from "@/content/site"

const description =
  "Arkel Lahi is a Second Lieutenant specializing in cyber, networks and AI intelligence, a full-stack developer and a Microsoft Certified Azure AI developer (AI-200, AI-103) based in Tirana, Albania."

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: {
    default: "Arkel Lahi — Second Lieutenant, full-stack developer, Microsoft Certified Azure AI",
    template: "%s — Arkel Lahi",
  },
  description,
  applicationName: "Arkel Lahi",
  authors: [{ name: person.name, url: person.site }],
  keywords: ["Arkel Lahi", "Second Lieutenant", "cyber", "networks", "AI", "full-stack developer", "Azure AI", "AI-200", "AI-103", "Tirana", "Albania", "BlueGrid"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: person.site,
    siteName: "Arkel Lahi",
    title: "Arkel Lahi — Second Lieutenant, full-stack developer, Microsoft Certified Azure AI",
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Arkel Lahi", description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#dce3d6",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: person.site,
  jobTitle: ["Second Lieutenant", "Full-Stack Developer"],
  knowsAbout: ["Cybersecurity", "Computer networks", "Artificial intelligence", "Microsoft Azure", "Web development"],
  address: { "@type": "PostalAddress", addressLocality: "Tirana", addressCountry: "AL" },
  sameAs: [person.linkedin, person.github, person.githubAlt, person.githubLegacy],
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
    <html lang="en">
      <body className="flex min-h-svh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
