# Deployment checklist

## Before merging

- [ ] `pnpm lint`, `npx tsc --noEmit` and `pnpm test` pass.
- [ ] `pnpm build` succeeds (42 static pages at the time of writing).
- [ ] `pnpm start`, then `python3 scripts/seo-check.py http://localhost:3000` reports "All checks passed".
- [ ] Spot-check in a browser: home, `/hire`, one case study, one article, `/sq`, the language switch, a 404.
- [ ] Phone check: no horizontal scroll at 320, 375, 390 and 430 px.
- [ ] The Vercel preview for the branch builds and loads.

## After deploying to production

- [ ] `https://www.arkellahi.com/sitemap.xml` and `/robots.txt` load; `/sq` serves `lang="sq"`.
- [ ] A random unknown URL returns 404.
- [ ] Run PageSpeed Insights on `/` (mobile and desktop) and note the numbers next to the local lab ones in PERFORMANCE_REPORT.md.
- [ ] Google Search Console (`sc-domain:arkellahi.com`): resubmit the sitemap; request indexing for `/`, `/hire`, `/sq`, `/dotnet-azure-developer`, `/full-stack-developer`, `/ai-development`, `/web-development`, `/engineering` and the articles (about ten requests a day).
- [ ] Bing Webmaster Tools: resubmit the sitemap; submit the same URLs (or rely on IndexNow).
- [ ] IndexNow: `https://api.indexnow.org/indexnow?url=<url>&key=4aa195abcd87f6da94b5d527801d1694` for each new or changed URL.
- [ ] Rich Results Test on `/`, `/hire`, one case study and one article.

## When content changes later

- Update `src/content/updated.ts` (or the article's `updated` date).
- Keep English and Albanian pairs in step: `src/lib/i18n.ts` lists them, and the tests fail if a landing page loses its Albanian twin.
- New article: add it to `src/content/articles.ts` as a draft first; publish when the evidence is in the repository.

## Rollback

Vercel keeps every deployment. If something breaks, promote the previous production deployment from the Vercel dashboard, then fix forward on a branch.
