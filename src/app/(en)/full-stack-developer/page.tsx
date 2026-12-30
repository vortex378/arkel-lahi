import type { Metadata } from "next"
import { LandingTemplate } from "@/components/landing-template"
import { landing } from "@/content/landing"
import { pageMeta } from "@/lib/seo"

const page = landing.en.fullstack

export const metadata: Metadata = pageMeta({ title: page.metaTitle, description: page.description, path: page.path })

export default function FullStackPage() {
  return <LandingTemplate page={page} locale="en" />
}
