// Engineering journal. Articles are data so they need no extra dependency; the page renders them on the server.
// Only articles backed by real evidence (code in a public repository, or measurements taken on this site)
// are published. Drafts are reachable by URL but marked noindex and kept out of the sitemap and lists.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: "ts" | "go" | "sql" | "css" | "bash"; code: string; caption?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string }

export type Article = {
  slug: string
  title: string
  description: string
  published: string // ISO date
  updated: string // ISO date
  status: "published" | "draft"
  topics: string[]
  blocks: Block[]
  sources: { label: string; href: string }[]
}

export const articles: Article[] = [
  {
    slug: "core-web-vitals-motion-heavy-portfolio",
    title: "Keeping the motion, losing the jank: Core Web Vitals on a WebGL portfolio",
    description:
      "How this site went from a local Lighthouse mobile score of 42 to the mid-80s without removing its 3D globe or scroll animations: what the traces showed, what fixed it, and what didn't help.",
    published: "2026-12-30",
    updated: "2026-12-30",
    status: "published",
    topics: ["Performance", "Next.js", "WebGL"],
    blocks: [
      {
        type: "p",
        text: "This site has a three.js globe in the hero, GSAP scroll animations, Lenis smooth scrolling and a WebGL speed shader on a video. On 30 December 2026, PageSpeed Insights scored it 69 on mobile and 68 on desktop, with a desktop Total Blocking Time of 3.8 seconds. The brief was to fix that without stripping out the parts that make the site feel like itself.",
      },
      {
        type: "note",
        text: "Every number below is a local lab measurement: Lighthouse 12.8.2 against a production build, simulated throttling, the median of three runs, in a two-core cloud container. Lab numbers are a guide for comparing changes, not what real visitors get. Field data from Chrome users only builds up with traffic.",
      },
      { type: "h2", text: "Measure first" },
      {
        type: "table",
        head: ["Local Lighthouse (median of 3)", "Mobile", "Desktop"],
        rows: [
          ["Performance score", "42", "64"],
          ["Largest Contentful Paint", "7.2 s", "1.4 s"],
          ["Total Blocking Time", "5.3 s", "9.1 s"],
          ["Cumulative Layout Shift", "0.000", "0.002"],
        ],
        caption: "Before any change.",
      },
      {
        type: "p",
        text: "Nine seconds of blocking time on desktop meant something was running all the time, not just during load. So I measured idle cost directly: Chrome's `Performance.getMetrics` task duration over eight seconds of doing nothing, with features switched off one at a time.",
      },
      {
        type: "table",
        head: ["Variant", "Main-thread work in 8 s of idle"],
        rows: [
          ["Everything on", "8.0 s"],
          ["CSS animations off", "8.0 s"],
          ["WebGL canvases off", "2.6 s"],
          ["Both off", "1.8 s"],
        ],
      },
      {
        type: "p",
        text: "The globe's render loop was keeping the main thread busy the whole time. Lighthouse's headless Chrome has no GPU, so WebGL runs on SwiftShader, a software renderer, and every frame is drawn on the CPU. Plenty of real laptops and phones end up on a software renderer too.",
      },
      { type: "h2", text: "1. Only run WebGL where there's a GPU" },
      {
        type: "p",
        text: "The fix keeps the globe for everyone and changes when it renders. A still frame of the real globe, captured from the canvas, now shows first. After the page has loaded and gone idle, a check reads the WebGL renderer string; three.js loads only when it isn't a software renderer. The same check gates the speed shader. It is a capability check, the same for every visitor, not a crawler check.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const info = gl.getExtension("WEBGL_debug_renderer_info")
const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER))
cached = !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)`,
        caption: "src/lib/gpu.ts",
      },
      { type: "h2", text: "2. Loops that sleep" },
      {
        type: "p",
        text: "A speedometer that reacts to scroll speed ran a `requestAnimationFrame` loop on every frame, forever, and a shared scroll-speed reader did the same. Both now start on a scroll event and stop once the speed settles, so an idle page costs nothing. The DOM is only touched when a displayed number actually changes.",
      },
      { type: "h2", text: "3. Put the largest paint in the HTML" },
      {
        type: "p",
        text: "On mobile, 94% of the Largest Contentful Paint was render delay: the element was the hero paragraph, and it started hidden behind a first-visit intro screen and a fade-in that waited for JavaScript. The intro is gone. The hero text is in the server HTML and visible on the first frame, and its entrance is a CSS animation that only moves it (`transform`), so the text is painted before the motion starts and the effect works without JavaScript.",
      },
      {
        type: "code",
        lang: "css",
        code: `@keyframes hero-rise {
  from { transform: translate3d(0, 26px, 0); }
}
.hero-rise { animation: hero-rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) both; }`,
        caption: "Opacity stays at 1, so the paint isn't delayed.",
      },
      { type: "h2", text: "4. Animation code after the first paint" },
      {
        type: "p",
        text: "Smooth scrolling, scroll-triggered reveals, the cursor label, link previews and the speedometer only add motion, so they now load in one chunk once the page is idle. Sections that pin on scroll load GSAP the same way and ask for one shared `ScrollTrigger.refresh()` when they're ready. One bug surfaced along the way: the smooth-scroll setup used to scroll to the top when it mounted, which is harmless at load but would yank a visitor who had already started scrolling, so its first run now skips that.",
      },
      { type: "h2", text: "5. Smaller font, found earlier" },
      {
        type: "p",
        text: "The variable font was discovered late (only after the CSS was parsed) and weighed 96 KB. It is now self-hosted through `next/font`, which preloads it and adds a size-matched fallback. Its weight and width axes were narrowed with fontTools to the ranges the site uses (weight 400 to 900, width 100% to 125%), which brought it to 66 KB with no visible change.",
      },
      { type: "h2", text: "6. Less DOM to hydrate" },
      {
        type: "p",
        text: "500 of the home page's 1,292 elements were decorative SVG illustrations on the project cards, sent once as HTML and again in the React payload. On the home page they are now drawn when the gallery comes within a screen of view; each case-study page still renders its illustration on the server. Sections far below the fold use `content-visibility: auto`, and a ResizeObserver refreshes scroll positions when they grow to their real size.",
      },
      { type: "h2", text: "7. Small things that added up" },
      {
        type: "list",
        items: [
          "The closed mobile menu is invisible, but its links still count as in view, so Next.js prefetched every page in it on load. Those links now prefetch only once the menu opens.",
          "Splitting headings into lines for their entrance measures layout, so each heading is now split when it comes within a screen of view instead of all at once.",
          "Video posters below the fold attach when the video gets close, and the posters are WebP.",
        ],
      },
      { type: "h2", text: "What didn't help" },
      {
        type: "list",
        items: [
          "Inlining the stylesheet into the HTML (Next.js `inlineCss`) made the first paint slower here, 1.07 s to 1.21 s on mobile, because the HTML grew. Reverted.",
          "Turning CSS animations off changed nothing measurable on idle cost; the canvas loop was the problem.",
        ],
      },
      { type: "h2", text: "Where it landed" },
      {
        type: "table",
        head: ["Local Lighthouse (median of 3)", "Mobile before", "Mobile after", "Desktop before", "Desktop after"],
        rows: [
          ["Performance score", "42", "86", "64", "100"],
          ["Largest Contentful Paint", "7.2 s", "3.0 s", "1.4 s", "0.7 s"],
          ["Total Blocking Time", "5.3 s", "0.37 s", "9.1 s", "0.03 s"],
          ["Cumulative Layout Shift", "0.000", "0.000", "0.002", "0.000"],
        ],
      },
      {
        type: "p",
        text: "What remains on mobile is mostly React hydrating a long page and the browser laying it out, plus Next.js prefetching the pages linked from the first screen so that navigation is instant. Those are trade-offs I'd rather keep than game. The next step is to watch the field data in Search Console once real visits build it up.",
      },
    ],
    sources: [
      { label: "Site source (vortex378/arkel-lahi)", href: "https://github.com/vortex378/arkel-lahi" },
      { label: "Lighthouse scoring", href: "https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" },
    ],
  },

  {
    slug: "optimistic-concurrency-reservations",
    title: "Exactly one wins: optimistic concurrency for apartment reservations",
    description:
      "Two sales agents open the same apartment and both press Reserve. How Floorline makes sure only one succeeds, with a version number, a pure command and a test that proves it.",
    published: "2026-12-30",
    updated: "2026-12-30",
    status: "published",
    topics: ["Domain design", "TypeScript", "Testing"],
    blocks: [
      {
        type: "p",
        text: "Floorline is a pre-sales platform for apartment buildings: buyers pick a unit floor by floor, and a sales office reserves, prices and sells them. The one bug it can't have is two agents promising the same apartment to two buyers.",
      },
      { type: "h2", text: "The rule lives in a pure function" },
      {
        type: "p",
        text: "Every unit carries a `version`. When an agent opens a unit, the interface remembers the version they saw and sends it with the change. The command compares it with the current version before anything else happens.",
      },
      {
        type: "code",
        lang: "ts",
        code: `export function changeUnitStatus(state: SandboxState, input: ChangeStatusInput, ctx: Ctx): Result<{ from: UnitStatus }> {
  const unit = state.units[input.code];
  if (!unit) return fail({ code: "not_found" });
  if (!can(input.actor.role, "unit.status")) return fail({ code: "forbidden" });
  if (unit.version !== input.expectedVersion) {
    return fail({ code: "conflict", currentVersion: unit.version });
  }
  // ...state machine check, then the new state with version + 1 and a history entry
}`,
        caption: "src/domain/commands.ts (shortened)",
      },
      {
        type: "p",
        text: "The function has no React and no I/O: state and input in, a result out. That makes the rule easy to test, and it means the rule doesn't change when the storage does.",
      },
      { type: "h2", text: "The test" },
      {
        type: "code",
        lang: "ts",
        code: `it("rejects a stale write: two agents reserving the same unit — exactly one wins", () => {
  const { state, code } = firstWith("available");
  const first = changeUnitStatus(state, { code, to: "reserved", expectedVersion: 1, actor: agent }, ctx());
  expect(first.ok).toBe(true);
  if (!first.ok) return;
  // The second agent opened the dialog when the unit was still at version 1.
  const second = changeUnitStatus(first.state, { code, to: "reserved", expectedVersion: 1, actor: admin }, ctx());
  expect(second).toEqual({ ok: false, error: { code: "conflict", currentVersion: 2 } });
});`,
        caption: "tests/unit/domain.test.ts",
      },
      { type: "h2", text: "Running commands like transactions in the browser" },
      {
        type: "p",
        text: "The public demo has no server: each visitor gets a sandbox in the browser. Two tabs can still race, so `dispatch` takes a lock with the Web Locks API, re-reads the latest saved state inside it, runs the command, saves, and tells other tabs through a BroadcastChannel.",
      },
      {
        type: "code",
        lang: "ts",
        code: `export function dispatch<T>(command: (state: SandboxState, ctx: Ctx) => Result<T>): Promise<Result<T>> {
  return withLock(() => {
    const latest = readPersisted() ?? getSnapshot();
    const result = command(latest, { now: Date.now(), id: newId });
    if (result.ok && result.state !== latest) {
      persist(result.state);
      setState(result.state, "local");
      channel?.postMessage({ type: "changed" });
    }
    return result;
  });
}`,
        caption: "src/lib/store/sandbox.ts",
      },
      {
        type: "p",
        text: "An end-to-end Playwright test covers the same race across two real tabs: a stale edit is rejected and the interface shows the latest data.",
      },
      { type: "h2", text: "Moving it to a server" },
      {
        type: "p",
        text: "With a database, the same check becomes part of the write: update the row only if its version is still the one the agent saw, and treat zero updated rows as a conflict. The domain function stays as it is; only `dispatch` changes.",
      },
      {
        type: "code",
        lang: "sql",
        code: `UPDATE units
SET status = 'reserved', version = version + 1
WHERE code = $1 AND version = $2;
-- 0 rows updated: someone else changed the unit first. Return a conflict.`,
        caption: "The server-side equivalent (a sketch, not in the repository yet).",
      },
    ],
    sources: [
      { label: "Floorline repository", href: "https://github.com/vortex378/floorline" },
      { label: "commands.ts", href: "https://github.com/vortex378/floorline/blob/main/src/domain/commands.ts" },
      { label: "domain.test.ts", href: "https://github.com/vortex378/floorline/blob/main/tests/unit/domain.test.ts" },
    ],
  },

  {
    slug: "transactional-outbox-go-kafka",
    title: "Duplicate and out-of-order events, made harmless: an outbox with Go, Kafka and PostgreSQL",
    description:
      "RoutePulse tracks shipments from scans that can arrive twice or in the wrong order. A transactional outbox, event IDs, sequence numbers and late offset commits keep the status right.",
    published: "2026-12-30",
    updated: "2026-12-30",
    status: "published",
    topics: ["Event-driven systems", "Go", "Kafka", "PostgreSQL"],
    blocks: [
      {
        type: "p",
        text: "In shipment tracking, scans come from handheld devices and depots. They can be sent twice, and they can arrive after a later scan. If the system trusts arrival order, a parcel marked Delivered can jump back to At hub.",
      },
      { type: "h2", text: "The path of a scan" },
      {
        type: "list",
        items: [
          "The Go API writes the scan to an `outbox` table in PostgreSQL, in the same request that accepts it.",
          "A publisher reads unpublished outbox rows and sends them to the Kafka topic `shipment.scans.v1`, keyed by shipment ID so one shipment's scans stay in order within a partition.",
          "A worker consumes each message and updates the shipment in a database transaction.",
        ],
      },
      {
        type: "p",
        text: "The outbox covers the gap between saving the request and publishing it. If the publisher crashes after sending but before marking the row as published, the message goes out again. That's fine, because the consumer is built to ignore it.",
      },
      { type: "h2", text: "One pure decision" },
      {
        type: "code",
        lang: "go",
        code: `// Decide is intentionally pure: workers can be retried without changing this rule.
// The database transaction and unique scan ID enforce the same decision across workers.
func Decide(currentSequence, incomingSequence int64, seen bool, status Status) Decision {
	if seen {
		return Duplicate
	}
	if incomingSequence <= currentSequence {
		return Stale
	}
	switch status {
	case Created, Collected, AtHub, OutForDelivery, Delivered, Delayed:
		return Accepted
	default:
		return Invalid
	}
}`,
        caption: "internal/tracking/tracking.go",
      },
      { type: "h2", text: "Applying it under a row lock" },
      {
        type: "p",
        text: "The worker locks the shipment row with `SELECT ... FOR UPDATE`, checks whether this scan ID was already seen, asks `Decide`, and either records the scan and moves the status forward or records the rejection with its reason. All in one transaction.",
      },
      {
        type: "code",
        lang: "go",
        code: `err = tx.QueryRow(ctx, \`SELECT sequence FROM shipments WHERE id=$1 FOR UPDATE\`, s.ShipmentID).Scan(&current)
// ...
decision := tracking.Decide(current, s.Sequence, seen, s.Status)
if decision == tracking.Accepted {
	// insert the scan, update status and sequence
} else if !seen {
	// record the rejected scan and why
}
return tx.Commit(ctx)`,
        caption: "cmd/routepulse/main.go (shortened)",
      },
      { type: "h2", text: "Commit the offset last" },
      {
        type: "p",
        text: "The worker fetches a message, applies it, and only then commits the Kafka offset. If the database step fails, the offset isn't committed and the message is processed again later, which the checks above make safe.",
      },
      {
        type: "code",
        lang: "go",
        code: `if err := apply(ctx, db, msg.Value); err != nil {
	log.Printf("scan processing failed: %v", err)
	time.Sleep(time.Second)
	continue
}
if err := reader.CommitMessages(ctx, msg); err != nil {
	log.Printf("kafka commit: %v", err)
}`,
      },
      { type: "h2", text: "What's not there yet" },
      {
        type: "p",
        text: "The Go tests cover the acceptance rules, and CI builds the Go and React code on every push. There's no Kafka integration test yet, no production authentication, and local development runs a single broker. A production version would add those, plus schema migrations and a dead-letter flow for malformed messages. The hosted preview is a browser simulation; the pipeline itself runs with Docker Compose.",
      },
    ],
    sources: [
      { label: "RoutePulse repository", href: "https://github.com/vortex378/routepulse" },
      { label: "tracking.go", href: "https://github.com/vortex378/routepulse/blob/main/internal/tracking/tracking.go" },
      { label: "main.go", href: "https://github.com/vortex378/routepulse/blob/main/cmd/routepulse/main.go" },
    ],
  },

  {
    slug: "overlap-checks-ef-core",
    title: "Double-booking checks in EF Core that hold under concurrency",
    description: "Draft: moving Dispatchly's technician overlap check from application code to a database-enforced guarantee.",
    published: "2026-12-30",
    updated: "2026-12-30",
    status: "draft",
    topics: [".NET", "EF Core", "SQL Server"],
    blocks: [
      {
        type: "p",
        text: "Draft. Dispatchly rejects an assignment when it overlaps another job for the same technician, but the check runs in application code, so two concurrent requests could both pass it. This article will be published once the database-level fix is in the repository and tested.",
      },
    ],
    sources: [{ label: "Dispatchly repository", href: "https://github.com/vortex378/dispatchly" }],
  },
]

export const publishedArticles = articles.filter((a) => a.status === "published")

/** Reading time at 220 words a minute, counting code at half weight. */
export function readingMinutes(a: Article): number {
  let words = 0
  for (const b of a.blocks) {
    if (b.type === "p" || b.type === "h2" || b.type === "note") words += b.text.split(/\s+/).length
    else if (b.type === "list") words += b.items.join(" ").split(/\s+/).length
    else if (b.type === "code") words += Math.round(b.code.split(/\s+/).length / 2)
    else if (b.type === "table") words += b.rows.flat().join(" ").split(/\s+/).length
  }
  return Math.max(1, Math.round(words / 220))
}
