import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function NotFoundSq() {
  return (
    <PageHero kicker="Gabim 404" title="Kjo faqe doli nga harta." lead="Nuk ekziston ose është zhvendosur. Ja ku mund të shkoni:" tone="violet" locale="sq">
      <div className="hero-rise mt-10 flex flex-wrap gap-4">
        <Link href="/sq" className="btn-primary">
          Ballina
        </Link>
        <Link href="/sq/projektet" className="btn-ghost">
          Projektet
        </Link>
        <Link href="/sq/kontakt" className="btn-ghost">
          Kontakt
        </Link>
      </div>
    </PageHero>
  )
}
