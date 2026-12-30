import "../globals.css"
import { SiteShell } from "@/components/site-shell"
import { baseMetadata } from "@/lib/base-metadata"

export { viewport } from "@/lib/base-metadata"
export const metadata = baseMetadata("en")

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>
}
