// Case-study detail for each project. Every statement here comes from the project's own repository
// (README, docs, tests, CI config) as of December 2026. No outcomes, user numbers or metrics are claimed
// beyond what the repository shows. Each study says plainly what kind of project it is.

export type ProjectType = "Product demo" | "Training platform" | "Portfolio demo" | "Engineering demo" | "Client website"

export type CaseStudy = {
  // Search snippet, under 160 characters.
  meta: string
  type: ProjectType
  // What the demo or site really is, in one line.
  reality: string
  problem: string
  role: string
  architecture: string[]
  decisions: { title: string; body: string }[]
  testing: string[]
  limitations: string[]
  next: string[]
  // Where these facts can be checked.
  sources: { label: string; href: string }[]
}

export const caseStudies: Record<string, CaseStudy> = {
  floorline: {
    meta: "Floorline case study: a real-estate pre-sales platform with a floor-by-floor picker, optimistic concurrency, Next.js 16 and Playwright tests.",
    type: "Product demo",
    reality: "A working demo with no database: a browser-side sandbox stands in for the backend, so each visitor gets their own copy of the data.",
    problem:
      "A developer selling apartments before the building is finished needs buyers to see what is still available, floor by floor, and a sales team that can reserve, price and sell units without two agents promising the same apartment.",
    role: "Product scope, design, code, tests and deployment.",
    architecture: [
      "Next.js 16 App Router with Cache Components and proxy.ts locale routing, in English, Albanian and Italian",
      "All business rules in src/domain as pure functions: (state, input, ctx) → Result, with no React and no I/O",
      "A browser store that runs each command like a small transaction: Web Locks for a cross-tab mutex, localStorage for state, BroadcastChannel to update other tabs",
      "Floor plans generated from polygon data, so the drawing and the click targets can't drift apart",
      "Prerendered unit pages with floor plans, €/m², similar homes, print styles, JSON-LD and hreflang",
    ],
    decisions: [
      {
        title: "Business rules as pure functions",
        body: "Reservations, price changes and lead moves are plain functions that are easy to unit-test. Moving to a real backend means running the same command inside a database transaction; the domain layer doesn't change.",
      },
      {
        title: "Optimistic concurrency",
        body: "Every unit carries a version. A status or price change sends the version the agent saw; if someone else changed the unit first, the command fails with a conflict and the interface shows the latest data.",
      },
      {
        title: "Roles enforced in the domain, not the buttons",
        body: "An agent can't change prices, undo a sale or read the price audit log, and those rules hold even if a button is shown by mistake.",
      },
      {
        title: "Status never shown by color alone",
        body: "Units are real buttons with full labels and keyboard support, and availability uses pattern as well as color.",
      },
    ],
    testing: [
      "32 unit tests: domain rules, pricing, concurrency, filters stored in the URL, i18n key parity and CSV export",
      "Playwright end-to-end tests on desktop and mobile, including live updates across tabs, a stale edit being rejected and a keyboard-only picker",
      "GitHub Actions runs lint, type check, unit tests, build and the end-to-end suite on every push",
    ],
    limitations: ["No server or database in the demo; data lives in each visitor's browser", "Demo personas instead of real sign-in"],
    next: ["Swap the sandbox for server actions that run the same commands in a database transaction", "Add real authentication for the sales office"],
    sources: [{ label: "Repository and README", href: "https://github.com/vortex378/floorline" }],
  },

  "afa-bank": {
    meta: "AFA BANK case study: a cybersecurity training platform around a simulated bank, on Cloudflare Workers and D1, with hardened sessions.",
    type: "Training platform",
    reality: "An educational simulation. There is no real money, payment network or bank integration, and account numbers use an AL-DEMO prefix.",
    problem:
      "Cybersecurity students need a realistic system to attack, defend and investigate, without touching anything real, and an instructor needs to run the round and judge the teams' reports.",
    role: "Design, code, security model, tests and deployment on Cloudflare.",
    architecture: [
      "React 19, TypeScript and Vite, with a lazy-loaded Three.js scene that has reduced-motion and static fallbacks",
      "API on Cloudflare Workers with Cloudflare D1 (SQLite) and nine SQL migrations",
      "Case answers kept in a private D1 vault and assigned per round, never committed to the repository",
      "Bilingual interface in Albanian and English",
    ],
    decisions: [
      {
        title: "Money as integers, transfers as one batch",
        body: "Balances are stored as integer hundredths of ALL. Debit and credit run in one atomic D1 batch so an overdraft rolls back, and idempotency keys stop a retried transfer from being applied twice.",
      },
      {
        title: "Sessions that can't be replayed for long",
        body: "Salted PBKDF2-SHA256 passwords; random, hashed, HttpOnly, SameSite=Strict sessions that expire after eight hours; role and status reloaded on every request.",
      },
      {
        title: "Hardening by default",
        body: "Rate-limited login, registration and lookups, same-origin checks on every change, parameterized SQL, a Content Security Policy and anti-framing headers.",
      },
      {
        title: "The game can't be skipped",
        body: "Lobby, team choice, launch, investigation, reports and verdict run in order, and the ordinary bank APIs can't be used to bypass that flow.",
      },
    ],
    testing: [
      "Vitest unit tests",
      "A Playwright browser regression that builds its own local database and five test identities, then covers the full room flow, session collisions, both languages, a virtual transfer and responsive layouts",
      "k6 load scripts and GitHub Actions CI",
    ],
    limitations: [
      "Balances refresh by polling every 10 to 15 seconds rather than by push",
      "No password recovery, email delivery, MFA or automated backups yet",
      "Runs on Cloudflare's free tier, with its request and database limits",
    ],
    next: ["Push updates instead of polling", "MFA and automated backups", "The planned third phase of the exercise"],
    sources: [
      { label: "Repository and README", href: "https://github.com/vortex378/afa-bank" },
      { label: "Security model", href: "https://github.com/vortex378/afa-bank/blob/main/SECURITY_HARDENING.md" },
    ],
  },

  workforceos: {
    meta: "WorkforceOS case study: timesheets and approvals with a state machine, row-locked decisions in PostgreSQL and an audit trail.",
    type: "Product demo",
    reality: "A public demo with synthetic data. The persona switcher lets a reviewer try both roles; it is not an authentication system.",
    problem:
      "In a timesheet system the hard part isn't the form. It's keeping decisions consistent when an employee and a manager act on the same entry, sometimes twice.",
    role: "Product scope, data model, code, tests and deployment.",
    architecture: [
      "Next.js 16 App Router with route handlers under /api",
      "PostgreSQL on Neon through postgres.js, with input validated by Zod",
      "Each visitor gets a private workspace, found through an opaque HTTP-only cookie",
    ],
    decisions: [
      {
        title: "An explicit state machine",
        body: "Draft → submitted → approved or rejected, with resubmission after a rejection. Every other transition returns an error.",
      },
      {
        title: "Row locks for decisions",
        body: "SELECT … FOR UPDATE locks the entry while its status and audit event are written in one transaction, so two conflicting decisions can't both succeed.",
      },
      {
        title: "Rules the database enforces too",
        body: "Valid statuses, hour bounds and one entry per person, project and date are database constraints, not just form validation.",
      },
    ],
    testing: [
      "Unit tests for valid and invalid role and state transitions and UTC week boundaries",
      "A smoke script against the live HTTP API: submits a draft, checks that self-approval and duplicate approval are blocked, then checks the stored status and audit event",
      "CI runs lint, formatting, unit tests and a production build on each push and pull request",
    ],
    limitations: ["No real sign-in, organization membership or payroll export", "No time-zone rules for multinational teams or data-retention policy"],
    next: ["Real sign-in and organization membership", "Authorization middleware, rate limiting and monitoring for a production tenant"],
    sources: [{ label: "Repository and README", href: "https://github.com/vortex378/workforceos" }],
  },

  dispatchly: {
    meta: "Dispatchly case study: a .NET 10 field-service dispatch API with ASP.NET Core, EF Core and xUnit tests, and a React frontend.",
    type: "Portfolio demo",
    reality: "The public preview runs in the browser and saves changes to local storage. The .NET API runs locally against a real database. It is not a production SaaS.",
    problem: "A field-service team has to schedule technicians across jobs without booking one person into two places at once.",
    role: "API, data model, frontend and tests.",
    architecture: [
      "C# and ASP.NET Core 10 Minimal APIs",
      "EF Core 10 with SQLite locally and the SQL Server provider for cloud",
      "React 19, TypeScript and Vite on the frontend, with a clearly labeled preview mode when the API isn't reachable",
      "A Dockerfile for the API; the preview is published to GitHub Pages by GitHub Actions",
    ],
    decisions: [
      {
        title: "Overlap checks for technicians",
        body: "The API rejects an assignment when its time interval overlaps another job for the same technician.",
      },
      {
        title: "Honest guard rails on a public demo",
        body: "Outside development, write routes need an API key header. The README says plainly that this limits public writes and is not a substitute for user authentication.",
      },
    ],
    testing: [
      "xUnit tests for the scheduling and status rules",
      "A strict TypeScript build and GitHub Actions on every push",
      "A live API smoke check confirmed job creation and a conflict response for an overlapping appointment",
    ],
    limitations: ["No user accounts, tenant isolation or EF Core migrations yet", "The overlap check needs a database-level concurrency strategy before multi-user production use"],
    next: [
      "Accounts, role-based access and tenant isolation",
      "EF Core migrations and production-safe seeding",
      "Enforce booking conflicts atomically under concurrent requests",
      "Deploy the API and SQL database, then run browser tests against it",
    ],
    sources: [{ label: "Repository and README", href: "https://github.com/vortex378/dispatchly" }],
  },

  routepulse: {
    meta: "RoutePulse case study: event-driven shipment tracking in Go, Kafka and PostgreSQL, with a transactional outbox for duplicate events.",
    type: "Engineering demo",
    reality: "The hosted preview is a browser simulation with sample data. The Go, Kafka and PostgreSQL pipeline is real code that runs locally with Docker Compose.",
    problem: "Shipment scans arrive twice, late or out of order, and the tracking status still has to end up right.",
    role: "Pipeline design, Go services, React dashboard and tests.",
    architecture: [
      "A Go API writes each scan to a PostgreSQL transactional outbox",
      "A publisher sends outbox rows to the Kafka topic shipment.scans.v1, keyed by shipment ID",
      "A Go worker consumes scans and updates the shipment projection in a database transaction",
      "A React and TypeScript dashboard to create shipments, simulate scans and trigger duplicates on purpose",
    ],
    decisions: [
      {
        title: "Transactional outbox",
        body: "It covers the gap between committing the API request and publishing to Kafka. A crash after publishing can send a message again, and the consumer makes that retry harmless.",
      },
      {
        title: "Event IDs and sequence numbers",
        body: "Duplicates are ignored by ID, and a scan with a lower sequence number is recorded as stale instead of moving the status backwards.",
      },
      {
        title: "Offsets after the database",
        body: "Kafka offsets are committed only after the database work succeeds, so a replayed message is safe.",
      },
    ],
    testing: ["Go tests for the acceptance rules", "GitHub Actions builds the Go and React code and runs the Go tests on every push"],
    limitations: ["No Kafka integration test yet", "No production authentication; Docker Compose runs a single broker"],
    next: ["Integration tests against Kafka", "Authentication, observability, schema migrations and a dead-letter flow for malformed messages"],
    sources: [{ label: "Repository and README", href: "https://github.com/vortex378/routepulse" }],
  },

  "albanian-tours-hub": {
    meta: "Albanian Tours Hub case study: a live tour website in four languages with WhatsApp booking, built with Next.js on Cloudflare Workers.",
    type: "Client website",
    reality: "A live website for a tour business. Bookings go through WhatsApp and are confirmed by a person; payment is cash on the day.",
    problem: "A small tour business needed travellers to find its day tours in their own language and book without paying online.",
    role: "Design, content structure, code, multilingual SEO and launch.",
    architecture: [
      "Next.js and TypeScript, built for Cloudflare Workers",
      "Four languages (English, Albanian, German and French) and more than 70 localized pages",
      "Nine bookable day tours with their own pages and six long-form travel guides",
      "Reviews stored in Cloudflare D1 through Drizzle ORM, held as pending until approved",
      "Maps with MapLibre and locally hosted destination films, each credited to its creator",
    ],
    decisions: [
      {
        title: "Cash only, by design",
        body: "The site never asks for a card. A booking starts as a request with the traveller's details and continues on WhatsApp.",
      },
      {
        title: "Real pages, not subdomains",
        body: "Tours, guides, booking, about and FAQ are pages in every language, each with a canonical URL and reciprocal hreflang.",
      },
      {
        title: "Discoverability files from day one",
        body: "robots.txt, a sitemap with images and video, a web manifest, llms.txt and an IndexNow key.",
      },
    ],
    testing: ["Lint and production-build commands are documented in the README; the repository has no automated test suite yet"],
    limitations: ["Search ranking depends on crawling and trust over time; no setup guarantees a position"],
    next: ["Add automated checks for the booking flow and the language versions", "Grow the travel guides"],
    sources: [
      { label: "Live site", href: "https://albaniatours-hub.com/en" },
      { label: "Repository and README", href: "https://github.com/vortex378/albania-travel-agency" },
    ],
  },
}
