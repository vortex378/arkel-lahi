import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing-template"
import { landing } from "@/content/landing"
import { pageMeta } from "@/lib/seo"

const page = landing.en.hire

export const metadata: Metadata = pageMeta({ title: page.metaTitle, description: page.description, path: page.path })

export default function HirePage() {
  return <LandingTemplate page={page} locale="en" />
}
