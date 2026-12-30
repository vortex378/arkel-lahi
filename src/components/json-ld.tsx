import { graph } from "@/lib/seo"

// One JSON-LD script per page. The data describes what is visible on the page, nothing more.
export function JsonLd({ nodes }: { nodes: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(nodes) }} />
}
