import Link from "next/link"
import { PageIntro } from "@/components/page-intro"

export default function NotFound() {
  return (
    <PageIntro seed={404} legend="Off the map" title="Page not found" lead={<>That page doesn&apos;t exist or has moved. Pick a direction:</>}>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-signal">
          Go to home
        </Link>
        <Link href="/work" className="btn-line">
          See my work
        </Link>
        <Link href="/contact" className="btn-line">
          Contact me
        </Link>
      </div>
    </PageIntro>
  )
}
