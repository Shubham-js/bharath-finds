# Bharath Finds

Marketing site for **Bharath Finds**, a new-generation Indian export house — _The world finds India. We find what matters._

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS 4 and Motion. Every route is prerendered as static HTML; navigation between pages is client-side, with native View Transitions where the browser supports them.

| Route        | What it is                                                                  |
| ------------ | --------------------------------------------------------------------------- |
| `/`          | Landing page: hero, manifesto, how we work, featured find, credentials      |
| `/about`     | Who we are, why we exist, principles (the photo gallery is hidden for now)  |
| `/finds`     | The product portfolio (filterable once there is more than one category)     |
| `/assurance` | Registrations we hold (papers and clearance steps are hidden for now)       |
| `/enquire`   | Working enquiry form (emails the team)                                      |

---

## Getting started

Requires **Node.js 24.15+**.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script                  | Does                                                           |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Development server                                             |
| `npm run build`         | Production build (fails on type errors)                        |
| `npm start`             | Serve the production build                                     |
| `npm run typecheck`     | `next typegen` (Next's generated types), then `tsc --noEmit`   |
| `npm run lint`          | ESLint (Next core-web-vitals + TypeScript + React Compiler rules) |
| `npm test`              | Unit and component tests (Vitest + Testing Library)            |
| `npm run test:coverage` | Tests with coverage; **fails below 90%**                       |
| `npm run check`         | typecheck → lint → tests with coverage. Run before every push. |

---

## The enquiry form

The form on `/enquire` posts to a Server Action (`src/features/enquire/actions.ts`) that validates the input, filters spam, rate-limits, and emails the enquiry to the team with **Reply-To set to the enquirer** — so replying from your inbox goes straight to them.

### Configure delivery

Copy `.env.example` to `.env.local` (or set the variables in your hosting dashboard) and choose **one** transport:

**Option A — Resend (recommended)**

1. Create an account at [resend.com](https://resend.com) and add and verify the `bharathfinds.com` domain (a few DNS records).
2. Create an API key.
3. Set:
   ```env
   RESEND_API_KEY=re_xxxxxxxx
   CONTACT_FROM_EMAIL="Bharath Finds <enquiries@bharathfinds.com>"
   CONTACT_TO_EMAIL=support@bharathfinds.com
   ```

**Option B — SMTP (your existing mailbox)**

Works with Google Workspace, Microsoft 365, Zoho or your host. Use an _app password_, not your login password.

```env
SMTP_HOST=smtp.gmail.com        # or smtp.office365.com, smtp.zoho.com…
SMTP_PORT=587                   # 465 for implicit TLS
SMTP_SECURE=false               # true with port 465
SMTP_USER=enquiries@bharathfinds.com
SMTP_PASSWORD=app-password
CONTACT_FROM_EMAIL="Bharath Finds <enquiries@bharathfinds.com>"
CONTACT_TO_EMAIL=support@bharathfinds.com
```

**Without either**, development logs each enquiry to the terminal (so you can try the form locally), and production shows visitors a polite "temporarily unavailable" message with the email address.

**Shared rate limiting (recommended on Vercel or any multi-instance host)**

The limiter counts in memory unless an [Upstash Redis](https://upstash.com) database is configured, in which case every instance shares one count. Create a database and set its REST credentials — or add the Upstash integration on Vercel, which sets the `KV_REST_API_*` pair for you:

```env
UPSTASH_REDIS_REST_URL=https://xxxx.upstash.io   # or KV_REST_API_URL
UPSTASH_REDIS_REST_TOKEN=xxxxxxxx                # or KV_REST_API_TOKEN
```

### Protection built in

- **Validation on both sides** — the same rules (`src/lib/enquiry/validation.ts`) run in the browser for instant feedback and on the server as the source of truth.
- **Spam** — a hidden honeypot field and a minimum time-to-submit. Bots receive a normal "success" so they learn nothing.
- **Rate limiting** — 5 enquiries per 10 minutes per client IP (`src/lib/enquiry/rateLimit.ts`). In memory by default, which protects a single server; with Upstash configured (above) the count is shared by every instance. The store only ever sees a hash of the address, and if it can't be reached the enquiry goes through and a warning is logged — a lost lead costs more than a missed limit.
- **Escaping** — every user-supplied value is HTML-escaped before it reaches the email template.

Links elsewhere on the site prefill the form: `/enquire?product=Fox%20Nuts` sets the product, `/enquire?topic=documents` writes the documents request.

---

## Editing content

All copy and data live in typed modules under `src/content/` — components never hold display strings. Emphasis in headings is written inline with asterisks: `"Every find has an *origin.*"` renders _origin._ in the accent italic.

- **Add a product:** add one object to `FINDS` in `src/content/finds.ts` (photos go in `src/assets/images/`). The Finds page, filters, enquiry form product list and links all follow automatically.
- **Add a licence number:** fill `reference` for the credential in `src/content/credentials.ts`; until then its card shows no reference line.
- **Show or hide a group of credentials:** `SHOWN_CREDENTIAL_GROUPS` in the same file drives both the Assurance page and the home page's tiles (the "consignment" papers are hidden for now).
- **Page copy:** `src/content/home.ts`, `about.ts`, `pages.ts` (finds, assurance, enquire, 404) and `site.ts` (navigation, footer, closing call to action).
- **Metadata:** per-page titles and descriptions in `PAGE_META` (`src/content/pages.ts`).

---

## Project structure

```
src/
├── app/                    Routes only — thin pages that compose features
│   ├── layout.tsx          Fonts, metadata, header/footer, skip link
│   ├── globals.css         Design tokens (@theme), base styles, components, keyframes
│   ├── <route>/page.tsx    One per page, each wrapped in <PageTransition>
│   ├── not-found.tsx, sitemap.ts, robots.ts, icon.svg, opengraph-image.jpg
├── components/
│   ├── brand/              Logo mark and wordmark
│   ├── layout/             Header (+ mobile menu), Footer, MotionProvider
│   └── ui/                 Shared building blocks: Button, PageHero, Reveal, ArchImage, Marquee…
├── features/<page>/        Page sections. Interactive ones carry the full set:
│   └── <Component>/          Component.tsx · constant.ts · helper.ts · *.pageObjects.ts · *.test.tsx
├── content/                Typed copy and data (the only place text lives)
├── constants/              App-wide constants: routes, motion timings, breakpoints
├── lib/                    Server-side modules: enquiry validation, mailer, rate limiter, logger
├── hooks/                  Shared hooks (useMediaQuery)
├── types/                  Shared types
├── utils/                  Pure helpers: text, URLs, collections, styles, metadata
├── assets/images/          Photographs (imported statically → automatic sizes and blur placeholders)
└── test/                   Test setup, fixtures, stubs
```

### Conventions

- **Strict TypeScript**, no `any`. Types are derived from constants where possible (`as const` + `keyof typeof`).
- **Imports**: external packages, a blank line, then project imports (`@/…`), then the component's own files (`./…`).
- **`constant.ts`** holds test IDs, copy and config for a component; **`helper.ts`** holds its pure logic, unit-tested directly.
- **Tests use page objects.** Every query and user action lives in `*.pageObjects.ts` and targets `data-test` attributes; `*.test.tsx` files read as behaviour specs. Coverage is enforced at 90% for logic and interactive components (see `vitest.config.mts`); presentational, animation-led sections are verified visually.
- **No console output** in application code (`no-console` is an error). Server events go through `src/lib/logger.ts` as structured JSON lines.
- **Secrets** only ever live in server environment variables; nothing sensitive is bundled for the browser.

---

## Design system

- **Palette** — maroon (`maroon-950…400`) and beige (`beige-50…500`), with a gilded beige (`brass`) used sparingly on maroon surfaces and the logo's terracotta for the mark and the Finds cards' accents (origin line, active photo dot, hover states). Surfaces set their own text, muted, rule and accent colours via `surface-dark` / `surface-light`.
- **Type** — Hanken Grotesk throughout, for headings, text and labels (its italic carries emphasis), self-hosted through `next/font`. Fraunces is kept only for the logo's wordmark (`font-wordmark`).
- **Type scale** — one size per role, set in `globals.css` and fluid from phone to desktop: `text-display` (home hero, 44–84px), `text-h1` (page titles, 40–72px), `text-h2` (section titles, 30–48px), `text-h3` (card titles, 24–30px), `text-h4` (item titles and short statements, 20–24px), `text-lead` (opening paragraphs, 18–19px); body text is 17px and `text-sm` is small print. `.eyebrow-lg` (14–16px) is the uppercase label that opens a page or a section; `.eyebrow` (13px) is the smaller one on facts, counters and captions. Pick the class by role, not by element, and keep each step below the one above it, so a section's title always leads its own content.
- **Spacing** — sections take their vertical rhythm from two tokens in `globals.css`: `--spacing-section` (56–88px at each end of a section: `py-section`, `pt-section`, `pb-section`) and `--spacing-stack` (40–64px between a section's intro and its body: `mt-stack`). Tune the whole site there rather than per component.
- **Alignment** — text aligns left. A section's eyebrow, title, lead and actions stack on one left edge, and a paragraph never sits alone in the right half of the page: a second column is for a picture, a diagram or a grid of cards. Key facts under a page title (`PageHero`'s `aside`) go below the lead, under a rule.
- **Motif** — photographs framed in round and pointed (Mughal) arches, except the Finds cards' plain hairline frame; a fine print grain over everything.
- **Motion** — headline reveals are pure CSS so they play before hydration; scroll-linked effects use Motion. All motion honours `prefers-reduced-motion`.
- **Accessibility** — skip link, landmarks, visible focus rings, ARIA tabs and carousel patterns with keyboard support, a focus-managed mobile menu (Escape to close, background made `inert`), labelled form fields with announced errors.
- **The home story's layout** — the story lays its copy out side by side (headline over the water, caption card bottom-left) on landscape screens that are desktop-wide *or* phone-short, via the `story-wide` / `story-short` variants in `globals.css`. `STORY_WIDE_QUERY` in `MakhanaStory/constant.ts` frames the illustration to match; a test keeps the two identical. Without JavaScript the story collapses to its opening frame (`noscript:` variant).

---

## Deployment

Deploys as-is to Vercel or any Node host (`npm run build && npm start`). Set the enquiry environment variables in the host's dashboard (and the Upstash pair on serverless hosting, so rate limiting is shared) and update `SITE.url` in `src/content/site.ts` if the domain differs from `https://bharathfinds.com`.
