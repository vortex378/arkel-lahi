# Content plan

Rule for every new page or article: it must be backed by something a visitor can check (code in a public repository, a measurement, a certificate, a live site). If the evidence isn't there yet, keep it as a draft (`status: "draft"` in `src/content/articles.ts`): drafts are reachable by URL but `noindex`, out of the sitemap and out of every list.

## Published (30 December 2026)

| Article | Evidence |
| --- | --- |
| Keeping the motion, losing the jank: Core Web Vitals on a WebGL portfolio | Lighthouse runs from this overhaul; the site's own code |
| Exactly one wins: optimistic concurrency for apartment reservations | Floorline `commands.ts`, `domain.test.ts`, e2e tests |
| Duplicate and out-of-order events, made harmless (Go, Kafka, PostgreSQL) | RoutePulse `tracking.go`, `main.go` |

## Draft

| Article | Needed before publishing |
| --- | --- |
| Double-booking checks in EF Core that hold under concurrency | The database-level fix committed to Dispatchly, with a test |

## Candidates (write when the evidence exists)

1. **Money as integers: a safe virtual ledger for a cyber exercise** (AFA BANK): atomic D1 batches, idempotency keys, the session model. Evidence: `SECURITY_HARDENING.md`, tests.
2. **Row locks and an audit trail: timesheet approvals in PostgreSQL** (WorkforceOS): `SELECT … FOR UPDATE`, the smoke script.
3. **Shipping a tour site in four languages** (Albanian Tours Hub): hreflang, per-language pages, structured data, IndexNow.
4. **What the field data said** (this site): a follow-up once Search Console has a few weeks of Core Web Vitals field data.
5. **Azure AI in a real feature**: only after there is a public repository or a client who agrees to be named.

## Pages to grow

- Add an Albanian summary of each case study if Albanian employers start finding `/sq/projektet`.
- Add a short "currently learning" or "recent work" note to `/hire` when it changes (with a date).
- When Nightshift Legends has a public build, add store links and a changelog to its page.

## Cadence

One article a month is plenty. Update `src/content/updated.ts` when a page's content changes, and the article's `updated` date when an article changes.
