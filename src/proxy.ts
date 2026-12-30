import { NextResponse, type NextRequest } from "next/server"
import { projects } from "@/content/site"
import { articles } from "@/content/articles"

const known: Record<string, Set<string>> = {
  work: new Set(projects.map((p) => p.slug)),
  engineering: new Set(articles.map((a) => a.slug)),
}

// Answer unknown project and article URLs with a real 404 before the page starts streaming.
// (Once streaming starts, the status code can no longer change.)
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/")
  if (slug && known[section] && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found-page", request.url), { status: 404 })
  }
}

export const config = {
  matcher: ["/work/:slug", "/engineering/:slug"],
}
