import type { ReactNode } from "react"
import "@fontsource-variable/geist-mono"
import { mona } from "@/lib/fonts"
import { Header } from "@/components/header"
import { DeferredMotion } from "@/components/deferred-motion"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { personNode, websiteNode } from "@/lib/seo"
import type { Locale } from "@/lib/i18n"

// The document shell shared by both languages. Each language has its own root layout so <html lang> is right
// in the server HTML; switching language is a normal full page load.
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={mona.variable} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col">
        {/* Marks that JavaScript runs, so reveal animations can start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd nodes={[personNode(locale), websiteNode()]} />
        <DeferredMotion />
        <Header locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  )
}
