import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { Header } from "@/components/sections/header"
import { Footer } from "@/components/sections/footer"
import { MobileNav } from "@/components/sections/mobile-nav"
import { FloatingCTA } from "@/components/sections/floating-cta"
import { PageTransition } from "@/components/page-transition"
import { certifications, personalInfo } from "@/content/data"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
})

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arkel Lahi",
  url: "https://arkellahi.com",
  jobTitle: "Full-Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Tirana", addressCountry: "AL" },
  sameAs: [
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.githubAlt,
    personalInfo.githubLegacy,
  ],
  hasCredential: certifications
    .filter((c) => c.featured)
    .map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: c.issuer },
      url: c.verifyUrl,
    })),
}

const siteDescription =
  "Arkel Lahi is a full-stack developer in Tirana, Albania, and a Microsoft Certified Azure AI Developer (AI-200, AI-103). Next.js, TypeScript, .NET and PostgreSQL — business software with AI where it helps."

export const metadata: Metadata = {
  metadataBase: new URL("https://arkellahi.com"),
  title: "Arkel Lahi — Full-Stack Developer | Microsoft Certified Azure AI Developer",
  description: siteDescription,
  keywords: [
    "Arkel Lahi",
    "Full Stack Developer",
    "Microsoft Certified",
    "Azure AI",
    "AI-200",
    "AI-103",
    "Next.js",
    "TypeScript",
    ".NET",
    "Tirana",
    "Albania",
  ],
  authors: [{ name: "Arkel Lahi", url: "https://arkellahi.com" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Arkel Lahi — Full-Stack Developer | Microsoft Certified Azure AI Developer",
    description: siteDescription,
    url: "https://arkellahi.com",
    siteName: "Arkel Lahi",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arkel Lahi — Full-Stack Developer | Microsoft Certified Azure AI Developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body className="dark">
        <script
          type="application/ld+json"
          // Person schema helps search engines link this site, LinkedIn, GitHub and credentials to one name.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <MobileNav />
          <FloatingCTA />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
