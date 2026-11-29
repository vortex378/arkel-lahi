# arkellahi.com

Personal website of Arkel Lahi: full-stack software engineer, Microsoft Certified in Azure AI, and officer cadet at the Armed Forces Academy (graduating 2027), focused on cyber, networks and AI intelligence.

**Live:** [arkellahi.com](https://arkellahi.com)

## Pages

- **Home**: interactive 3D globe hero (arcs from Tirana), stack marquee, pinned horizontal project gallery, capabilities, holographic certificate cards
- **Work**: filterable project grid and a case study per project (the preview morphs in from the card)
- **About**: bio, military service, the National Cybersecurity Marathon 2025 award (SimSpace), timeline, toolkit
- **Credentials**: Microsoft, HackerRank and Udemy certificates, each linked to the issuer's verification page
- **Studio**: BlueGrid services for businesses
- **Contact**: a form that opens a ready-to-send email or WhatsApp message (no backend needed)

## Stack

Next.js 16 (App Router, Cache Components, View Transitions), TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText, Flip, ScrambleText), Lenis, three.js, Mona Sans and Geist Mono (self-hosted). Deployed on Vercel.

Motion respects `prefers-reduced-motion`: the globe renders one still frame (and can still be dragged) and text appears without animation. The system cursor is used everywhere.

## Editing content

All copy, certifications and projects live in [`src/content/site.ts`](src/content/site.ts). Every claim should link to something checkable.

## Run locally

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.
