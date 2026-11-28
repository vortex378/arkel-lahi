import { NextResponse, type NextRequest } from "next/server"
import { projects } from "@/content/site"

const slugs = new Set(projects.map((p) => p.slug))

// Answer unknown project URLs with a real 404 before the page starts streaming.
// (Once streaming starts, the status code can no longer change.)
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2]
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_project-not-found", request.url), { status: 404 })
  }
}

export const config = {
  matcher: "/work/:slug",
}
