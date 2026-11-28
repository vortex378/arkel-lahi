import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function NotFound() {
  return (
    <PageHero kicker="Error 404" title="This page drifted off the map." lead="It doesn't exist or has moved. Here's where you can go instead:" tone="violet">
      <div data-reveal className="mt-10 flex flex-wrap gap-4">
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
    </PageHero>
  )
}
