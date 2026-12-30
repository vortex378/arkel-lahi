import "./globals.css"
import type { Metadata } from "next"
import Link from "next/link"
import { SiteShell } from "@/components/site-shell"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arkellahi.com"),
  title: "Page not found — Arkel Lahi",
  robots: { index: false, follow: true },
}

// Any URL that matches no route, in either language. English first, Albanian below.
export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <PageHero kicker="Error 404" title="This page drifted off the map." lead="It doesn't exist or has moved. Here's where you can go instead:" tone="violet">
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">
            Go to home
          </Link>
          <Link href="/work" className="btn-ghost">
            See my work
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact me
          </Link>
        </div>
        <p lang="sq" className="mt-10 text-mist">
          Kjo faqe nuk ekziston.{" "}
          <Link href="/sq" className="link-glow text-ink">
            Shkoni te faqja në shqip
          </Link>
          .
        </p>
      </PageHero>
    </SiteShell>
  )
}
