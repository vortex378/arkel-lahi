# SEO audit: arkellahi.com

Audit date: 30 December 2026. Branch: `seo-overhaul`.

## Starting point

| Area | Before | Problem |
| --- | --- | --- |
| Positioning | "Software engineer by day, game developer by night" as the H1; title led with game development | The page didn't say plainly what role Arkel is hiring for, or where |
| Homepage title | "Arkel Lahi — Albanian software engineer and game developer, Microsoft Certified, 3rd place AKSK Cybersecurity Marathon" | 110+ characters, truncated in results, no location |
| Canonicals | Root layout set `canonical: "/"`, inherited by any page that didn't override it | Risk of pages pointing their canonical at the home page |
| Structured data | One Person object in the layout, a separate VideoGame object; no IDs | Entities not connected; no WebSite, WebPage, BreadcrumbList or Article |
| Sitemap | 13 URLs, one hard-coded date for all | No language alternates; dates not tied to content changes |
| Languages | English only | No Albanian pages for Albanian searchers and employers |
| Hiring intent | Only /contact | No page answering "hire a software engineer in Tirana", ".NET developer Albania" and similar |
| Case studies | Highlights list per project | No problem, architecture, decisions, testing or limitations; project type not labelled |
| Content depth | No articles | Nothing demonstrating how Arkel thinks about engineering problems |
| Breadcrumbs | None | No visible trail, no BreadcrumbList |
| Keywords meta | Long `keywords` list | Ignored by Google; reads as stuffing |
| Performance | PSI mobile 69, desktop 68 (TBT 3.8 s) | See PERFORMANCE_REPORT.md |

## What changed

- **Homepage**: H1 is now "Arkel Lahi, Software engineer in Tirana, Albania"; the "by day / by night" line stays as a secondary tagline. Title "Arkel Lahi | Software Engineer in Tirana, Albania" (51 characters). New order: hero, credentials, projects, expertise, live sites, experience and education, Nightshift, journal, hiring.
- **Metadata**: one `pageMeta()` helper (`src/lib/seo.ts`) gives every page its own title, description, self-canonical, Open Graph and Twitter tags, and hreflang where a translation exists. The layout no longer sets a canonical.
- **Structured data**: one graph with stable IDs: `https://www.arkellahi.com/#person` and `#website` on every page; each page adds its WebPage type (ProfilePage, AboutPage, CollectionPage, ContactPage), a BreadcrumbList, and where relevant VideoGame (`/nightshift-legends#game`), SoftwareSourceCode (case studies), BlogPosting (articles), FAQPage (landing pages, matching the visible FAQ) and Organization (BlueGrid, with Arkel as founder).
- **Albanian**: 11 pages under `/sq`, each with its own root layout so the server HTML has `lang="sq"`. Reciprocal hreflang (en, sq, x-default = English). No automatic redirects by IP or browser language. English URLs unchanged.
- **New English pages**: `/hire`, `/dotnet-azure-developer`, `/full-stack-developer`, `/ai-development`, `/web-development`, `/engineering` and three articles.
- **Case studies**: problem, role, architecture, key decisions, testing, limitations, next steps and sources, all from each repository's README and tests. Each is labelled: product demo, training platform, portfolio demo, engineering demo or client website.
- **Breadcrumbs**: visible on every inner page, matching the BreadcrumbList.
- **Sitemap**: 33 URLs with language alternates and `lastmod` from `src/content/updated.ts` (articles use their own `updated` date). Drafts excluded.
- **404**: real 404 status for unknown pages, unknown project slugs and unknown article slugs; a shared bilingual 404 via `global-not-found`.
- **llms.txt**: rewritten as a plain factual summary with links. It makes no claims about AI citation.

## Checks that pass (local production build)

`python3 scripts/seo-check.py http://localhost:3123` crawls the sitemap and checks: status 200, `html lang`, exactly one H1, unique titles and descriptions (50–200 characters), self-canonical, reciprocal hreflang with English x-default, JSON-LD parses, BreadcrumbList on inner pages, no noindex on listed pages, every internal link resolves, drafts are noindex and not in the sitemap. Result: 33 URLs, all checks passed.

## Not verified here

- Rich-result eligibility in Google's Rich Results Test (needs the live URL).
- How Google will choose the canonical and the sitelinks: that's Google's decision after crawling.
- Search Console coverage and Core Web Vitals field data: they build up after deployment.

## Measurement

The site has no analytics script, and none was added: the brief allows analytics events only where analytics already exists, and rules out paid services. Search Console (queries, pages, Core Web Vitals field data) and Bing Webmaster Tools are the measurement for now. If you later want visit counts, a privacy-friendly, cookie-free option without form tracking is the right fit; add it as its own change.
