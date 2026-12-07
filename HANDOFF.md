# Handoff — Bharath Finds website

_Last updated: 6 December 2026. Read `README.md` first for setup, structure and conventions; this note covers status and what's next._

## Where things stand

A complete Next.js 16 / React 19 / TypeScript (strict) / Tailwind 4 / Motion site. All routes prerender statically; `npm run check` (types → lint → tests with 90% coverage thresholds) and `npm run build` pass — **198 tests, ~98.5% statement coverage**. Nothing is committed to git yet, and the repo has no remote.

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # before every push
```

### Pages
`/` landing · `/about` · `/finds` · `/assurance` · `/origins` · `/enquire` (working form) · branded 404 · sitemap, robots, icon, OG image.

### The landing-page hero: "The story of a makhana"
A full-bleed, scroll-driven illustrated story (`src/features/home/MakhanaStory/`). A pinned section; scroll progress drives a camera across one continuous hand-drawn SVG world in **7 chapters**: Bloom → Gather → Sun-dry → Roast & pop → Ship → (voyage at sea with a dusk → night → dawn transition) → Arrive (foreign port) → Receive (buyer's shop). Headline over the dawn sky on frame 0, caption card + clickable chapter rail, "Skip the story", and **tap-to-pop** makhana with milestones that end in an enquiry CTA. Copy lives in `HOME_STORY` / `HOME_HERO` in `src/content/home.ts`.

Key files: `MakhanaStory.tsx` (section + scroll mapping), `StoryStage.tsx` (responsive viewBox + layers), `Cull.tsx` (off-screen culling), `helper.ts` (pure, tested: camera stops, stage view, culling ranges, night keyframes, foreground kinds…), `constant.ts`, `story.css` (`ms-*` animations), `scenes/*` (one file per chapter + Sky, FarLayer, WorldBase, VoyageShip, Night, primitives).

### Enquiry form
Server Action `src/features/enquire/actions.ts` → validation (shared client/server), honeypot + min fill time, per-IP rate limit, branded HTML email (user input escaped), Reply-To = enquirer. Transport chosen by env (`src/lib/enquiry/mailer.ts`): **Resend** (`RESEND_API_KEY`) or **SMTP** (`SMTP_*`); with neither, dev logs enquiries to the terminal and production shows a polite fallback. Rate limiter chosen by env (`src/lib/enquiry/rateLimit.ts`): **Upstash Redis** (`UPSTASH_REDIS_REST_URL` + `_TOKEN`, or Vercel's `KV_REST_API_URL` + `_TOKEN`) shared across instances, otherwise in memory.

### Footer
"Managed by Shubham Jain" → LinkedIn (`FOOTER.credit` in `src/content/site.ts`).

## Done in the 5 December session

- **Landscape phones** (was item 10): the story now has its own layout condition, `story-wide` = landscape (≥ 1.1 : 1) and either ≥ 1024px wide **or** ≤ 500px tall, plus a compact `story-short` variant. Landscape phones get the side-by-side layout with smaller type, so the headline no longer runs under the buttons and the caption card no longer covers the scene. This also fixed **iPad Pro portrait** (1024×1366): the copy used `lg:` (wide layout) while the illustration was framed for the stacked one; both now follow the same query.
- **Small phones** (item 11): the bottom pills wrapped to two lines at 360px and crowded the Gather diver. The pop hint is now "Tap to pop a makhana" and the skip pill reads "Skip" below 400px (its accessible name stays "Skip the story"). The Roast & pop popper is 1.2× larger and drawn in from the edge, and that chapter's camera stop moved to 3.04, so he stays whole on a 340-unit phone view.
- **Scroll cue** (item 13): the thin line is replaced by a small makhana dropping toward a brass chevron.
- **No JavaScript** (item 12): the section shrinks to one screen and the illustration shows, framed for desktop; the caption and pills are hidden (`noscript:` variant). Before, the copy sat on blank beige (the lead and ghost button were invisible) over about eight screens of dead scroll.
- **Performance** (item 8): profiled on a 390×844 viewport at 4× and 6× CPU throttling. 358 ambient CSS loops ran all the time across the whole world, including 72 star twinkles by day. Groups more than half a chapter off screen are now culled: `data-culled` → `display: none` plus `animation: none`, because `display: none` on an SVG group leaves its children's animations running in Chrome. The night sky is culled while invisible. About 70 loops now run at a time, and main-thread cost per scroll frame went from ~10.5 ms to ~6.5 ms at 4× (~15 ms to ~12 ms at 6×). Raster/GPU cost wasn't measurable headless, so a real low-end Android is still worth a look.
- **Cross-browser** (item 7): every page, two story chapters, and an in-app (view-transition) navigation render the same in Playwright WebKit and Firefox as in Chromium, at desktop and phone sizes, with no console errors. The only `mask-composite` rule (`.arch-ogee-outline`) was unused and is removed; the ogee photo mask (`.arch-ogee`) renders in both engines.
- **Shared rate limiter** (item 6): `resolveRateLimiter` picks Upstash Redis over its REST API (no SDK) when configured. It uses a sliding window approximated from two fixed ones, sends only a hash of the client IP, and fails open (with a logged warning) if the store is unreachable.
- Two foreground grass clumps moved a few units (1996, 4916) so none leans over the sea on ultra-wide or landscape-phone views; the foreground test now covers those screens.

## Done in the 6 December session

- **Home ribbon** (the phrases scrolling right to left under the story): about a quarter of its old height (24px on phones, ~42–45px on desktop, was 96–183px), with type to match (13–22px, was 40–88px). The logo between phrases is gone; space alone separates them now. The alternate phrases are plain italic: the outline style turned into a smudge at this size. The ribbon's speed is now set per element (`--marquee-duration`, moved to `@theme inline` so it takes effect): about 60px a second on desktop.
- **Featured find**: the "View all finds" button is removed; "Enquire about fox nuts" is the only button.
- **"04 · From pond to port" (Every find has an origin) is hidden on the home page for now**: `<JourneyRail />` and its import are commented out in `src/app/page.tsx`, and Assurance is numbered 04 instead of 05. To restore it, uncomment both and set `index` in `AssurancePreview.tsx` back to 5. The `/origins` page is unchanged.
- **Assurance page**: the "Reference · Shared on request" line is gone from the four registration cards (a card shows the line again once its `reference` is filled in). Two sections are hidden for now: **"02 · Papers that travel"** (via `SHOWN_CREDENTIAL_GROUPS` in `src/features/assurance/constant.ts`, which also drops its "With every consignment 02" count from the hero) and **"03 · How a consignment clears"** (commented out in `src/app/assurance/page.tsx`, with how to restore it).
- **About page**: **"03 · In practice"** (the field-to-crate gallery) is hidden for now: commented out in `src/app/about/page.tsx`.
- **Origins page**: **"Current origin"** (Fox Nuts, from Bihar) is hidden for now: commented out in `src/app/origins/page.tsx`.
- **Closing call to action** ("Have something in mind?"): with those two sections hidden, it followed another maroon-800 section on About and Origins; the two ran together and its logo arc looked cut off mid-air. It now steps down to maroon-900 whenever the section above it is maroon-800 (a CSS sibling rule in `ClosingCta.tsx`), so it needs no change when the hidden sections come back. Home and Finds are unchanged.
- **Enquiry page**: the "Get in touch" card (email address, copy button and "What happens next" steps) is **removed**, not hidden: the page is the heading and the form. Its component and copy are deleted; the email address is still in the footer.

## What's left

**Needs input from the owner**
1. Email delivery: Resend API key + verified `bharathfinds.com` domain, **or** SMTP host/port/user/app-password; plus the receiving inbox. Put them in `.env.local` / the host's env settings.
2. Rate limiting on serverless: create an Upstash Redis database (or add the Upstash integration on Vercel) and set the two REST variables. **Add them to `.env.example` too**: the 5 Dec session couldn't edit `.env*` files under the current permission settings. The block to add is in the README ("Shared rate limiting").
3. Review copy written during the build (fox-nut description, clearance steps, the 7 story captions, and the shortened pills: "Tap to pop a makhana", "Skip"). Add real licence numbers (IEC, FSSAI, APEDA, GST) in `src/content/credentials.ts`. The cards show no reference line until a number is filled in, then show it.
4. Instagram reel reference (`https://www.instagram.com/reel/Dep0bs0sKRE/`) was never viewed: the account restricts viewers and the Chrome profile with the Claude extension isn't logged in. Needs a login in that profile, or screenshots/recording.

**Before launch**
5. Commit to git (on a branch); add a remote and push.
6. Deploy (e.g. Vercel) with the email and Upstash env vars; confirm `SITE.url` in `src/content/site.ts`.
7. Check on real devices: a low-end Android (raster cost of the full-screen SVG; the main thread is now well inside budget) and real Safari on iOS/macOS (Playwright WebKit is close to Safari, but not identical).

**Polish**
8. On phones the Roast & pop popper now sits near the right edge. If it reads as cramped, nudge `CHAPTER_FOCUS[3]` (3.04) up a little.
9. After many taps the pop-counter message ("12 makhana popped · You'd make a fine popper.") wraps to two lines on phones. It's transient, but a shorter message format would tidy it.

## Gotchas for whoever continues
- **SVG + CSS animation:** a CSS-animated `transform` replaces an SVG element's `transform` attribute. Position with an outer `<g transform>` and animate an inner element. Pivoted parts use `ms-pivot` (transform-box: view-box, origin 0 0) and are drawn around local (0,0).
- **Culling:** wrap anything new and animated that lives at one place in the world in `<Cull from to>` (in its layer's x units; `CullLayer` sets the parallax). Cull state is a DOM attribute written as the camera moves, never React state, so panning never re-renders the SVG. Don't style on the `style` attribute: Motion rewrites it every frame, and a `[style*=…]` selector made frames 3× slower.
- **Story layout:** keep `STORY_WIDE_QUERY` (constant.ts) and the `story-wide` variant (globals.css) identical; a test checks it. Tailwind's one-line `@custom-variant x (@media a, b)` breaks on the comma, so the variant uses the block form with `@slot`.
- **Nested SVG sizing:** CSS `size-*` is ignored on an `<svg>` nested inside another SVG; use `x/y/width/height` attributes (see the logo stamps).
- **Tests:** house style is the Page Object Model: all Testing Library queries/actions live in `*.pageObjects.ts`, tests only assert, and IDs come from each component's `constant.ts` (`data-test`). With Motion components, install fake timers **once per file** (`beforeAll`/`afterAll`); switching back to real timers mid-file freezes Motion's frame loop.
- **Next 16 specifics:** `cacheComponents` is on, so `useSearchParams` needs a Suspense boundary (the enquiry form uses a shimmer fallback), and `new Date()` in server components must sit in a `"use cache"` scope (see `CopyrightYear`). Bundled docs: `node_modules/next/dist/docs/`.
- **Header tone:** `DARK_HERO_ROUTES` in `src/content/site.ts` controls light-on-dark at the top of a page (`/origins` only; the home hero is light).
- **Visual QA without a phone:** Playwright (from any local install) can drive the built site at any viewport, with or without JS, under CPU throttling (`Emulation.setCPUThrottlingRate`), and in WebKit/Firefox. That's how the checks above were made.
