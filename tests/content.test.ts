import { test } from "node:test"
import assert from "node:assert/strict"
import { articles, publishedArticles, readingMinutes } from "../src/content/articles.ts"
import { caseStudies } from "../src/content/case-studies.ts"
import { landing } from "../src/content/landing.ts"
import { highlight } from "../src/lib/highlight.ts"

test("drafts never appear in the published list", () => {
  assert.ok(publishedArticles.every((a) => a.status === "published"))
  assert.ok(articles.some((a) => a.status === "draft"))
})

test("articles have dates, sources and a reading time", () => {
  for (const a of articles) {
    assert.match(a.published, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(a.updated >= a.published, `${a.slug}: updated before published`)
    assert.ok(a.sources.length > 0, `${a.slug}: no sources`)
    assert.ok(readingMinutes(a) >= 1)
  }
})

test("every case study says what kind of project it is and cites a source", () => {
  for (const [slug, s] of Object.entries(caseStudies)) {
    assert.ok(s.type, slug)
    assert.ok(s.reality.length > 20, `${slug}: no reality note`)
    assert.ok(s.meta.length <= 160, `${slug}: meta too long`)
    assert.ok(s.sources.every((x) => x.href.startsWith("https://")), slug)
  }
})

test("the training platform is never presented as a real bank", () => {
  assert.match(caseStudies["afa-bank"].reality, /no real money/i)
})

test("landing pages exist in both languages with matching structure", () => {
  for (const id of Object.keys(landing.en) as (keyof typeof landing.en)[]) {
    const en = landing.en[id]
    const sq = landing.sq[id]
    assert.ok(sq.path.startsWith("/sq/"), id)
    assert.equal(en.sections.length, sq.sections.length, `${id}: section count differs`)
    assert.equal(en.faq.length, sq.faq.length, `${id}: FAQ count differs`)
    assert.ok(en.description.length <= 200 && sq.description.length <= 200, `${id}: description too long`)
  }
})

test("the highlighter escapes HTML and marks tokens", () => {
  const out = highlight('const a = "<b>" // note', "ts")
  assert.ok(!out.includes("<b>"))
  assert.ok(out.includes('<span class="tok-k">const</span>'))
  assert.ok(out.includes('<span class="tok-c">// note</span>'))
})
