import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Page } from "@/components/page"
import { JsonLd } from "@/components/json-ld"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ArticleBody } from "@/components/article-body"
import { articles, readingMinutes } from "@/content/articles"
import { breadcrumbNode, ids, pageMeta, site } from "@/lib/seo"

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<"/engineering/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const a = articles.find((x) => x.slug === slug)
  if (!a) return {}
  return pageMeta({
    title: a.title,
    description: a.description,
    path: `/engineering/${a.slug}`,
    type: "article",
    publishedTime: a.published,
    modifiedTime: a.updated,
    // Drafts are reachable by URL only: not indexed, not in the sitemap, not listed.
    noindex: a.status === "draft",
  })
}

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export default async function ArticlePage({ params }: PageProps<"/engineering/[slug]">) {
  const { slug } = await params
  const a = articles.find((x) => x.slug === slug)
  if (!a) notFound()
  const path = `/engineering/${a.slug}`
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/engineering" },
    { name: a.title, path },
  ]

  return (
    <Page>
      {a.status === "published" && (
        <JsonLd
          nodes={[
            {
              "@type": "BlogPosting",
              "@id": `${site}${path}#article`,
              headline: a.title,
              description: a.description,
              url: `${site}${path}`,
              mainEntityOfPage: `${site}${path}`,
              datePublished: a.published,
              dateModified: a.updated,
              inLanguage: "en",
              keywords: a.topics.join(", "),
              author: { "@id": ids.person },
              publisher: { "@id": ids.person },
              isPartOf: { "@id": `${site}/engineering#blog` },
              image: `${site}/opengraph-image`,
            },
            breadcrumbNode(crumbs),
          ]}
        />
      )}
      <article className="shell pb-24 pt-28 md:pb-32 md:pt-36">
        <Breadcrumbs crumbs={crumbs} className="hero-rise" />
        <header className="mt-10 max-w-[52rem]">
          {a.status === "draft" && <p className="kicker hero-rise">Draft, not published</p>}
          <h1 className="display hero-rise mt-4 text-[clamp(2.3rem,5.4vw,4.6rem)] [--d:0.06s]">{a.title}</h1>
          <p className="hero-rise mt-6 text-[clamp(1.08rem,1.5vw,1.25rem)] leading-relaxed text-mist [--d:0.12s]">{a.description}</p>
          <p className="hero-rise mt-6 text-[0.92rem] text-dim [--d:0.16s]">
            By <Link href="/about" className="link-glow text-mist">Arkel Lahi</Link>, <time dateTime={a.published}>{fmt(a.published)}</time>
            {a.updated !== a.published && (
              <>
                , updated <time dateTime={a.updated}>{fmt(a.updated)}</time>
              </>
            )}
            . {readingMinutes(a)} min read.
          </p>
        </header>
        <div className="mt-14">
          <ArticleBody blocks={a.blocks} />
        </div>
        <footer className="mt-16 max-w-[44rem] border-t border-[rgb(140_165_255/0.14)] pt-8 text-[0.95rem] text-dim">
          Sources:{" "}
          {a.sources.map((s, i) => (
            <span key={s.href}>
              {i > 0 && ", "}
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-glow text-mist">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          ))}
          .{" "}
          <Link href="/engineering" className="link-glow text-mist">
            More from the journal
          </Link>
          {" · "}
          <Link href="/hire" className="link-glow text-mist">
            Hire me
          </Link>
        </footer>
      </article>
    </Page>
  )
}
