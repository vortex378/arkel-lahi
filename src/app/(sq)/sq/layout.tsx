import "../../globals.css"
import { SiteShell } from "@/components/site-shell"
import { baseMetadata } from "@/lib/base-metadata"

export { viewport } from "@/lib/base-metadata"
export const metadata = baseMetadata("sq")

// Albanian pages: own root layout so the server HTML says <html lang="sq">.
export default function AlbanianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="sq">{children}</SiteShell>
}
