# Performance report

Date: 30 December 2026. Branch: `seo-overhaul`.

## How these numbers were taken

- **Local lab, not PageSpeed Insights.** Lighthouse 12.8.2 (CLI), Chrome headless, against `pnpm build && pnpm start` on a two-core cloud container. Default simulated throttling (mobile: Moto G Power profile, 4× CPU slowdown; desktop preset). Each figure is the **median of three runs**.
- Headless Chrome in this container has no GPU (WebGL runs on SwiftShader), which is close to what Lighthouse sees in PageSpeed Insights.
- Lab numbers are for comparing changes. Real-visitor numbers (field data) appear in Search Console after enough traffic.

## PageSpeed Insights before the work (live site, 30 December 2026, from the brief)

| | Mobile | Desktop |
| --- | --- | --- |
| Performance | 69 | 68 |
| LCP | 3.5 s | — |
| TBT | 870 ms | 3,840 ms |

Run PSI again after deployment and add the numbers here.

## Home page, local lab (median of 3)

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | --- | --- | --- | --- |
| Performance | 42 | **86** | 64 | **100** |
| First Contentful Paint | 1.8 s | 1.1 s | 0.4 s | 0.3 s |
| Largest Contentful Paint | 7.2 s | 3.0 s | 1.4 s | 0.7 s |
| Total Blocking Time | 5,315 ms | 368 ms | 9,051 ms | 26 ms |
| Cumulative Layout Shift | 0.000 | 0.000 | 0.002 | 0.000 |
| Speed Index | 4.6 s | 1.8 s | 1.6 s | 0.8 s |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |

Mobile runs: 77, 87, 86. Desktop runs: 100, 100, 100.

## Other pages, local lab (median of 3)

| Page | Mobile perf | Mobile LCP | Mobile TBT | Desktop perf | Desktop TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/hire` | 81 | 3.0 s | 548 ms | 99 | 100 ms | 0.000 |
| `/sq` | 78 | 3.0 s | 595 ms | 100 | 48 ms | 0.000 |
| `/work/floorline` | 84 | 2.8 s | 460 ms | 99 | 96 ms | 0.000 |
| `/engineering/core-web-vitals-motion-heavy-portfolio` | 91 | 2.3 s | 272 ms | 100 | 20 ms | 0.001 |

`/sq`, `/work/floorline` and the article were measured before the last two changes (lazy heading split, mobile-menu prefetch), which improved `/` and `/hire` by 5 to 10 points, so they are likely a little better now.

Accessibility, Best Practices and SEO are 100 on every page measured.

## What was wrong

1. **WebGL render loop on a software renderer.** The globe kept the main thread about 100% busy while on screen (8.0 s of work per 8 s idle; 2.6 s with canvases off).
2. **Always-on animation-frame loops** for the scroll speedometer and the shared scroll-speed reader.
3. **LCP render delay of 94% on mobile**: the hero paragraph started hidden behind a first-visit intro and a script-driven fade-in.
4. **Animation libraries on the critical path** (GSAP, Lenis, cursor effects) loaded with the page.
5. **Late, heavy font**: 96 KB, discovered only after the CSS.
6. **Large DOM**: 500 of 1,292 home-page elements were decorative SVG, sent twice (HTML and React payload).
7. **Repaint-heavy CSS**: an infinite background-position "sheen" on headings.
8. **Prefetch of hidden links**: the closed mobile menu's links triggered prefetches of every page.

## What changed

| Change | Files |
| --- | --- |
| Removed the intro; hero text server-rendered and visible on frame one, with a transform-only CSS entrance | `home-hero.tsx`, `page-hero.tsx`, `globals.css`, inner page heroes |
| Globe: still frame first; three.js only after load + idle and only on a hardware GPU (renderer-string check) | `globe.tsx`, `lib/gpu.ts`, `public/media/globe-*.webp` |
| Speed shader skipped on software GL | `speed-video.tsx` |
| HUD and scroll-speed loops sleep when idle; DOM writes only on change | `scroll-hud.tsx`, `lib/scroll-speed.ts` |
| Smooth scroll, scroll animations, cursor, link preview and HUD load after first paint | `deferred-motion.tsx`, `motion-layer.tsx`, `lib/motion.ts` |
| Pinned sections load GSAP on idle and share one ScrollTrigger refresh | `nightshift-chapter.tsx`, `horizontal-gallery.tsx` |
| Headings split into lines only as they approach the viewport | `motion-manager.tsx` |
| Mona Sans self-hosted via `next/font/local` (preload + size-matched fallback); axes narrowed, 96 → 66 KB | `lib/fonts.ts`, `src/fonts/` |
| Home gallery illustrations drawn on approach; offscreen sections use `content-visibility: auto` | `lazy-visual.tsx`, `page.tsx`, `globals.css` |
| Heading sheen runs once instead of forever | `globals.css` |
| Video posters attach near the viewport; WebP posters; small site thumbnails (240 px) | `loop-video.tsx`, `intro-player.tsx`, `public/sites/thumb/` |
| Mobile-menu links prefetch only once the menu opens | `header.tsx` |
| Root style written only when the menu state changes | `header.tsx` |
| First-run guard so deferred smooth scroll never jumps a visitor back to the top | `smooth-scroll.tsx` |

Nothing visible was removed: the globe, scroll animations, speedometer, speed shader, pinned sections and the heading sheen all remain.

## Tried and reverted

- `experimental.inlineCss`: mobile FCP went from 1.07 s to 1.21 s because the HTML grew. Reverted.

## What's left

- On mobile, most remaining blocking time is React hydrating a long page and Next.js prefetching the routes linked from the first screen (kept because it makes navigation instant).
- Mobile LCP (about 3 s in the lab) is mostly the simulated network fetching the page's JavaScript before the paint; the hero paragraph itself paints in about 0.3 s unthrottled.
- The brief's targets (95+ mobile, LCP under 2 s, TBT under 150 ms on mobile) are **not met in this lab**. Desktop meets them. Next steps if mobile needs more: fewer client components on the home page, splitting the home page into fewer, lighter sections, or turning off prefetch for links below the hero.
