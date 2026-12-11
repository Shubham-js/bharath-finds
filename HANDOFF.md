# Handoff — Bharath Finds website

_Last updated: 11 December 2026. Read `README.md` first for setup, structure and conventions; this note covers status and what's next._

## Where things stand

A complete Next.js 16 / React 19 / TypeScript (strict) / Tailwind 4 / Motion site. All routes prerender statically; `npm run check` (types → lint → tests with 90% coverage thresholds) and `npm run build` pass — **192 tests, ~98.4% statement coverage** (re-run 11 December). Nothing is committed to git yet and the repo has no remote; the GitHub setup is half done (see below).

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # before every push
```

### Pages
`/` landing · `/about` · `/finds` · `/assurance` · `/enquire` (working form) · branded 404 · sitemap, robots, icon, OG image.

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
- **"04 · From pond to port" (Every find has an origin) is hidden on the home page for now**: `<JourneyRail />` and its import are commented out in `src/app/page.tsx`, and Assurance is numbered 04 instead of 05. To restore it, uncomment both. Section numbers were removed on 10 December, so there's nothing to renumber. The `/origins` page was unchanged; it was removed on 10 December.
- **Assurance page**: the "Reference · Shared on request" line is gone from the four registration cards (a card shows the line again once its `reference` is filled in). Two sections are hidden for now: **"02 · Papers that travel"** (via `SHOWN_CREDENTIAL_GROUPS`, now in `src/content/credentials.ts`, which also drops its "With every consignment 02" count from the hero) and **"03 · How a consignment clears"** (commented out in `src/app/assurance/page.tsx`, with how to restore it).
- **About page**: **"03 · In practice"** (the field-to-crate gallery) is hidden for now: commented out in `src/app/about/page.tsx`.
- **Origins page**: **"Current origin"** (Fox Nuts, from Bihar) is hidden for now: commented out in `src/app/origins/page.tsx`. The whole page was removed on 10 December.
- **Closing call to action** ("Have something in mind?"): with those two sections hidden, it followed another maroon-800 section on About and Origins; the two ran together and its logo arc looked cut off mid-air. It now steps down to maroon-900 whenever the section above it is maroon-800 (a CSS sibling rule in `ClosingCta.tsx`), so it needs no change when the hidden sections come back. Home and Finds are unchanged.
- **Enquiry page**: the "Get in touch" card (email address, copy button and "What happens next" steps) is **removed**, not hidden: the page is the heading and the form. Its component and copy are deleted; the email address is still in the footer.

## Sharing, GitHub and Node (7–8 December)

No changes to the site itself.

- **As a file:** `~/Desktop/Claude Test/bharath-finds.zip` (946 KB, 174 files), rebuilt on 11 December with every change up to then, and checked with a clean `npm ci`, `npm run check` and `npm run build` from the unzipped copy. (The first zip, from 6 December, had 183 files.) It leaves out `node_modules`, `.next`, `coverage`, `.git`, `.gstack`, `.vercel`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `.DS_Store` and every `.env*` file. That includes `.env.example`, because the session couldn't open it to check for real keys. Rebuild the zip after any change. Delete the old one first, or `zip` adds to it and keeps files that no longer exist:
  ```bash
  cd "$HOME/Desktop/Claude Test" && rm -f bharath-finds.zip && zip -rq bharath-finds.zip bharath-finds -x "bharath-finds/node_modules/*" "bharath-finds/.next/*" "bharath-finds/coverage/*" "bharath-finds/.git/*" "bharath-finds/.gstack/*" "bharath-finds/.vercel/*" "bharath-finds/.env*" "bharath-finds/tsconfig.tsbuildinfo" "bharath-finds/next-env.d.ts" "*.DS_Store"
  ```
- **GitHub, half set up:** the repo goes on the owner's own GitHub account, not the one this Mac's global Git settings and `gh` use, so the account is set for this repo only. Done so far: an SSH key made just for this repo (`~/.ssh/bharath_finds_deploy`, no passphrase), and `core.sshCommand` in `.git/config` set to `ssh -i ~/.ssh/bharath_finds_deploy -o IdentitiesOnly=yes`. Pushes from this folder use that key, and nothing else on the Mac changes. The remaining steps are item 6 below.
- **Node 26:** the current LTS (26.14.0) is allowed. `engines` is `>=24.15`, Next.js 16.5 needs `>=20.9`, and no installed package rules it out. The one exception, a Windows 32-bit `sharp` binary, never installs on a Mac or on Vercel. It hasn't been run on 26 yet. To switch with nvm: `nvm install 26 && nvm use 26`, then `npm ci`, `npm run check` and `npm run build`.

## Done on 10 December

- **The Origins page is removed**, not hidden. Deleted: the route, its sections (`Narrative`, `JourneyPath`, `CurrentOrigin`), its copy and metadata (`ORIGINS_PAGE`, `PAGE_META.origins`) and `ROUTES.origins`. The header, mobile menu, footer and sitemap all build from `ROUTES`/`PRIMARY_NAV`, so they no longer list it. `/origins` is now a 404. Nothing is committed to git, so the 6 December zip held the only copy of the deleted files. That zip was no longer in `Desktop/Claude Test` on 11 December, so unless it was kept elsewhere, they're gone for good.
- **Links to it are gone.** On `/finds`, each find loses its "See its origin" button, so "Enquire about this find" is the only one. The hidden home journey section ("From pond to port") loses its closing "See the whole journey" card. The section itself stays hidden and can still be restored (see the 6 December notes). `src/content/journey.ts` and the `origin-*.webp` photos are kept for it.
- **Options only Origins used are removed:** `PageHero`'s maroon `tone`, and `DARK_HERO_ROUTES`, which made the header start light-on-dark over a maroon hero. Every page now opens on a light section.
- Checked in Chromium against the production build, at 1440 and 390 wide: no page links to `/origins`; the header, mobile menu and footer list About us, Finds and Assurance (plus Enquire); and there are no console errors.
- **Finds page:** the "Looking for something else?" card (`RequestFind`) is removed, not hidden. Its copy (`FINDS_PAGE.request`) and the `Plus` icon only it used are gone too. The find now leads straight into the closing "Have something in mind?" section, which still invites enquiries about products not yet listed, as does the hero's "Not listed? We source on request". Checked at 1440 and 390 wide.
- **The Finds product display now matches the owner's prototype** (`Bharath_Finds_40.html`). `FindCard` replaces the editorial spread (`FindFeature`).
  - Each find is a card: a 4:5 photo carousel in a hairline frame, then the name, a terracotta origin line, the description, tag pills and an underlined "Enquire about this find".
  - Cards sit in a grid of 1, 2 or 3 columns (from `sm` and `lg`), with the prototype's lowered alternate cards.
  - The carousel takes the prototype's caption pill, arrows and centred dots (the active dot is terracotta) and drops the "01 / 04" counter.
  - "Showing N finds" is now screen-reader only. It is still announced when filtering.
  - The prototype has no spec table or "Makhana" subtitle, so both are gone, along with their data (`specs`, `localName`).
  - Measured against the prototype at 1440, 1024, 768 and 390, the type sizes, colours, caption, arrows and dots match. The card is wider at 1440 only because the site's page width (88rem) is wider than the prototype's.
  - One deliberate difference: a stray rule in the prototype (`.card .ph svg { opacity: .5 }`) fades its arrow icons below the 3:1 contrast minimum. Here they stay solid.
- **Section numbers removed.** The "01 ——" before every section label ("Why we exist", "What we stand for", "Registrations we hold" and the rest) is gone. `Eyebrow` and `SectionIntro` no longer take an `index`, so bringing back a hidden section needs no renumbering. Numbers that label items inside a section stay: the Find/Verify/Deliver counters ("01 / 03"), the numbered principles on About, the photo captions and tabs, the story's chapter buttons and the phone menu.
- **Home "Registered, licensed, inspected" tiles:** Phytosanitary and Lab reports are gone. The tiles now follow the same switch as the Assurance page, `SHOWN_CREDENTIAL_GROUPS`, which moved from `src/features/assurance/constant.ts` to `src/content/credentials.ts` now that two pages read it. The four registrations sit 2×2, and the grid goes three across only when that fills every row: an empty cell would show the hairline background.
- **Tighter vertical rhythm.** Ten one-off section paddings (up to 11rem a side) are replaced by two tokens in `globals.css`:
  - `--spacing-section`: 56–88px at each end of a section (`py-section`).
  - `--spacing-stack`: 40–64px between a section's intro and its body (`mt-stack`).

  The page hero, footer and hidden sections use them too. Measured from one section's content to the next, the empty space drops from 230–380px to 160–217px on desktop and from 150–230px to 60–150px on phones. The space under the marquee went from 176 to 86px (96 to 56px on phones). Change those two values to loosen or tighten the whole site.
- **Footer:** the oversized "Bharath Finds" line (up to 18rem, decorative) is removed. So are the footer's `relative overflow-hidden` classes, which only clipped it. The logo and tagline still open the footer. No page scrolls sideways at 1440 or 390.
- **Light footer.** The footer was maroon-950 straight after the dark closing section, so the two ran together.
  - It is now `surface-light` on beige-200 (`#E9E1D2`), one step deeper than the page, with a hairline top border for pages where it follows a light section (`/enquire`, 404).
  - Links, email and "Back to top" now use maroon. The button's hover is maroon instead of brass.
  - The `html` background moved from maroon-950 to beige-200, so over-scrolling past the footer shows no dark seam.
  - Contrast on the new footer: links 10.7:1, muted text 4.8:1.
- **Header "Enquire" button.** It now uses the site's main button (colour sweep on hover) in a compact size, instead of a plain pill. Its arrow chip was removed on 11 December.
  - On hover, terracotta sweeps up with a warm glow. The text turns white: 4.6:1 on terracotta, where beige would only reach 3.9:1.
  - A white glint crosses it, every 2 seconds since 11 December (it was 6). The reduced-motion setting stills it.
  - Phones now get a compact Enquire button beside the menu, from 360px wide. When the menu is open, the menu's own link replaces it.
  - New reusable modifiers in `globals.css`: `btn-sm`, `btn-accent`, `btn-shine`. A header test covers the phone button.
- **One typeface, one type scale.** The owner asked for the navbar's font everywhere, and for titles to lead their content again: small labels sat over far larger statements.
  - **Font:** Hanken Grotesk for everything, now with its true italic for *emphasis*. Fraunces stays only in the logo's wordmark, at its one weight. The site loads three font files, 86 KB in all.
  - **Scale** (`globals.css`, picked by role, not by element; documented in the README): `text-display` home hero 44–84px, `text-h1` page titles 40–72, `text-h2` section titles 30–48, `text-h3` card titles 24–30, `text-h4` item titles and short statements 20–24, `text-lead` 18–19. Body stays 17px. The old `text-display-2xl…sm` tokens are gone.
  - **Measured at 1440 wide, before → after:**
    - Page titles: 104–133px → 72px.
    - Section titles: 55–104px → 48px. The closing "Have something in mind?" was the largest heading on most pages.
    - Card titles: Find/Verify/Deliver 104px → 30px, so they no longer outrank their section title.
    - The largest non-heading text: the home statement 78px → 48px, About's "We close that gap" 35px → 24px, the footer line 35px → 24px.
    - Section labels (eyebrows): 11.5px → 13px.

    On phones: page titles 48–54px → 40px, section titles 32–48px → 30px.
  - **API:** `SectionIntro` loses its `size` prop, since every section title is one size. `PageHero`'s `compact` now only trims spacing.
  - Emphasis styling is a single base rule: any `em` is italic in the surface accent. The `.font-serif` hook is gone.
  - **Find/Verify/Deliver cards:** the "01 / 03" counter moved to the top and the title joined its text at the foot. A 30px title alone at the top left a hole.
  - **About's gap diagram now fits small phones** (was "Before launch" item 9). The side columns may shrink (`minmax(0,1fr)`), and a container query steps the labels down a size when the diagram is under 17rem across. There's no sideways scroll and no overlapping words from 320 to 640 wide. Only a 280px folded phone still overlaps.
  - Checked against the production build: every page at 1440 and 390; the home hero in each story layout (desktop, laptop, phone, 360×640, landscape phone, iPad portrait); story captions; the phone menu. The marquee is still wider than a 4K screen.
  - **To undo it:** the change is saved outside the repo in `../bharath-finds-backups/2026-12-10-typography/`.
    - `typography.patch` holds the exact change: 30 files, 29 under `src/` plus the README.
    - `before.tar.gz` is a snapshot of the whole project from just before.
    - `UNDO.txt` explains the steps.

    From the project folder, run `patch -R -p1 < ../bharath-finds-backups/2026-12-10-typography/typography.patch` (add `--dry-run` to check first). The same command without `-R` applies it again. Reversing the patch restores the snapshot byte for byte (checked).

## Done on 11 December

- **Header "Enquire" button:** text only. The desktop button lost its arrow chip (the phone one never had it). The white glint now comes round every 2 seconds instead of 6: the sweep itself still takes 1.3s, with a shorter rest in between. Reduced motion still stills it. The `.btn-accent:hover .btn-icon` rule went with the chip.
- **"What we do" cards (Find / Verify / Deliver) are shorter.** They no longer have a minimum height (it was `min(70vh, 36rem)`, 576px on desktop), which left about 200px empty between the counter and the title. The text now sets the card's height, and the arch photo fills the rest of it.
  - The photo takes 4 of 12 columns on desktop (was 5).
  - Text and photo sit side by side from 768px wide (was 1024). Tablets used to get a full-width photo under the text.
  - The points list has one width (35rem), so all three cards wrap alike and match in height.
  - **Measured:**
    - Desktop: 576px → 422px tall, photo 497×536 → 389×382.
    - Tablet at 768: 431–459px tall. Before, the photo ran full width under the text.
    - Phones: unchanged, with the photo under the text.
- **Text aligns left throughout.** Paragraphs no longer sit alone in the right half of the page:
  - **Page intros** (About, Finds, Assurance, Enquire): the lead sits right under the title. Finds' and Assurance's key facts follow below it, under the rule (`PageHero`'s `aside`).
  - **Home, "Who we are":** the "Between India's producers…" note sits under the statement, with "Read our story" below it.
  - **About, "Why we exist":** the heading, intro and "We close that gap…" stack on the left, with the diagram beside them (below them on phones). The heading is no longer sticky.
  - **About, principles:** each description sits under its title.
  - **Assurance, "Copies of any certificate":** the heading, text and button stack.
  - **Closing "Have something in mind?"** (every page): it stacks, with the button and email on one row.
  - **404:** left-aligned (it was centred). The logo watermark moved to the right, as on the page intros.
  - **Kept as they were:** two-column layouts whose second column is a picture or a grid (featured find, the home Assurance tiles, the registration cards, the Find / Verify / Deliver photos), the footer's columns, and the gap diagram's right-hand labels, which line up with their end of the arc.

  The rule is now in the README (Design system → Alignment).
- **About page photos** ("Where it begins" / "Where it is chosen", `SourceDiptych`) **are half their size:** 632×758px → 316×379 on desktop, aligned left with the text. On phones they now sit side by side, at 167×209px each; they used to be full width, one above the other. They're capped at 41rem for the pair, so on tablets they stay about the same size (316px; they were 340). The logo badge between them, the corner rounding and the scroll drift (48 → 24px) are scaled down to match.
- **Page and section labels are bigger.** "• ABOUT US", "• ASSURANCE", "WHY WE EXIST", "WHAT WE DO", "START A CONVERSATION" and the rest, including the home hero's "• INDIAN EXPORT HOUSE", go from 13px to 16px on desktop and 14px on phones, with slightly tighter letter spacing. They use a new `eyebrow-lg` style (`globals.css`), set by `Eyebrow`, `PageHero`, the home hero and the 404 page. The small item labels stay at 13px (`.eyebrow`): fact names, "01 / 03" counters, photo captions and footer column headings. The home hero was re-checked in every story layout: the label clears the header everywhere, and the landscape-phone layout still hides it.
- **Checks:** `npm run check` (192 tests) and `npm run build` pass. No page scrolls sideways at 320, 360, 390, 768, 1024 or 1440 wide. Every changed section was screenshotted at 1440 and 390, the cards at 768–1920 and the About photos at 390–1440, on the dev server and the production build.
- **`npm run check` now works on a fresh copy.** `npm run typecheck` runs `next typegen` before `tsc --noEmit`, as the Next.js docs advise for CI. `next-env.d.ts` and the route types (`LayoutProps`, image imports) are generated files, left out of Git and the zip. Without them, `check` on a new unzip or clone failed with 18 type errors until `npm run dev` or `npm run build` had run once. To go back, set the script to `tsc --noEmit` in `package.json`.
- **To undo it:** the change is saved outside the repo in `../bharath-finds-backups/2026-12-11-header-cards-alignment/`.
  - `change.patch` holds the exact change: 17 files, 14 under `src/` plus `package.json`, the README and this file.
  - `before.tar.gz` holds those 17 files as they were.
  - `UNDO.txt` explains the steps.

  From the project folder, run `patch -R -p1 < ../bharath-finds-backups/2026-12-11-header-cards-alignment/change.patch` (add `--dry-run` to check first). Undo the newest change first: this one, then the 10 December typography patch.

## What's left

**Needs input from the owner**
1. Email delivery: Resend API key + verified `bharathfinds.com` domain, **or** SMTP host/port/user/app-password; plus the receiving inbox. Put them in `.env.local` / the host's env settings.
2. Rate limiting on serverless: create an Upstash Redis database (or add the Upstash integration on Vercel) and set the two REST variables. **Add them to `.env.example` too**: the 5 Dec session couldn't edit `.env*` files under the current permission settings. The block to add is in the README ("Shared rate limiting"). While you're there, check that `.env.example` holds only placeholders: it's left out of the zip, and should stay out of the first commit until someone has checked it.
3. Review copy written during the build (fox-nut description, clearance steps (hidden for now), the 7 story captions, and the shortened pills: "Tap to pop a makhana", "Skip"). Add real licence numbers (IEC, FSSAI, APEDA, GST) in `src/content/credentials.ts`. The cards show no reference line until a number is filled in, then show it.
4. Instagram reel reference (`https://www.instagram.com/reel/Dep0bs0sKRE/`) was never viewed: the account restricts viewers and the Chrome profile with the Claude extension isn't logged in. Needs a login in that profile, or screenshots/recording.
5. With "Papers that travel" hidden on `/assurance`, the rest of the site still promises papers with every consignment:
   - The body of the home Assurance section (`HOME_ASSURANCE` in `src/content/home.ts`). Its Phytosanitary and Lab reports tiles were removed on 10 December.
   - Two home pillar points (`HOME_PILLARS`) read "Independent lab reports, per lot" and "Phytosanitary certificate per shipment".
   - The Assurance lead and meta description say it too (`ASSURANCE_PAGE.lead`, `PAGE_META.assurance` in `src/content/pages.ts`).

   Keep this copy if it's true of every shipment, or trim it.

**Before launch**
6. **Put it on GitHub** (half set up, see above). On github.com, signed in as the owner's account, create an empty private repo `bharath-finds` (no README, .gitignore or licence). In its Settings → Deploy keys, add the contents of `~/.ssh/bharath_finds_deploy.pub` and tick **Allow write access**. Then, in the project folder:
   ```bash
   ssh -i ~/.ssh/bharath_finds_deploy -o IdentitiesOnly=yes -T git@github.com   # expect "Hi <username>/bharath-finds!"
   git config user.email "<id>+<username>@users.noreply.github.com"           # this repo only; GitHub → Settings → Emails
   git commit --amend --only --no-edit --reset-author   # the create-next-app commit has a machine-local email
   git add -A && git reset -q -- .env.example           # leave it out until checked (item 2)
   git commit -m "Bharath Finds website"
   git remote add origin git@github.com:<username>/bharath-finds.git
   git push -u origin main
   ```
   This Mac's global Git email belongs to another account, so set `user.email` before committing. If you add the account with `gh auth login`, answer **no** to "Authenticate Git with your GitHub credentials?". A yes replaces the GitHub login that Git keeps in the Keychain for every repo on the Mac.
7. Deploy (e.g. Vercel) with the email and Upstash env vars; confirm `SITE.url` in `src/content/site.ts`. On Vercel's free (Hobby) plan, deploys from a private repo can be blocked when the commit email doesn't belong to the GitHub account linked to the Vercel login. That's another reason for the noreply email in item 6. Without GitHub, `npx vercel` deploys straight from the folder.
8. Check on real devices: a low-end Android (raster cost of the full-screen SVG; the main thread is now well inside budget) and real Safari on iOS/macOS (Playwright WebKit is close to Safari, but not identical). On iPhone, also look at the new type, especially the italics.

**Polish**
9. On phones the Roast & pop popper now sits near the right edge. If it reads as cramped, nudge `CHAPTER_FOCUS[3]` (3.04) up a little.
10. After many taps the pop-counter message ("12 makhana popped · You'd make a fine popper.") wraps to two lines on phones. It's transient, but a shorter message format would tidy it.
11. The category filter only appears once there's a second category, and it still uses the site's chip style (taller, with counts). The prototype's chips are slimmer, with no counts. Restyle them in `FindsCatalogue.tsx` if they should match too.

## Gotchas for whoever continues
- **SVG + CSS animation:** a CSS-animated `transform` replaces an SVG element's `transform` attribute. Position with an outer `<g transform>` and animate an inner element. Pivoted parts use `ms-pivot` (transform-box: view-box, origin 0 0) and are drawn around local (0,0).
- **Culling:** wrap anything new and animated that lives at one place in the world in `<Cull from to>` (in its layer's x units; `CullLayer` sets the parallax). Cull state is a DOM attribute written as the camera moves, never React state, so panning never re-renders the SVG. Don't style on the `style` attribute: Motion rewrites it every frame, and a `[style*=…]` selector made frames 3× slower.
- **Story layout:** keep `STORY_WIDE_QUERY` (constant.ts) and the `story-wide` variant (globals.css) identical; a test checks it. Tailwind's one-line `@custom-variant x (@media a, b)` breaks on the comma, so the variant uses the block form with `@slot`.
- **Nested SVG sizing:** CSS `size-*` is ignored on an `<svg>` nested inside another SVG; use `x/y/width/height` attributes (see the logo stamps).
- **Tests:** house style is the Page Object Model: all Testing Library queries/actions live in `*.pageObjects.ts`, tests only assert, and IDs come from each component's `constant.ts` (`data-test`). With Motion components, install fake timers **once per file** (`beforeAll`/`afterAll`); switching back to real timers mid-file freezes Motion's frame loop.
- **Next 16 specifics:** `cacheComponents` is on, so `useSearchParams` needs a Suspense boundary (the enquiry form uses a shimmer fallback), and `new Date()` in server components must sit in a `"use cache"` scope (see `CopyrightYear`). Bundled docs: `node_modules/next/dist/docs/`.
- **Header tone:** every page opens on a light section, so the header starts maroon-on-beige and turns light-on-dark only over the open mobile menu (`getHeaderTone` in `src/components/layout/Header/helper.ts`). A page with a maroon first screen would need a light-on-dark-at-top rule again; Origins had one until 10 December.
- **Visual QA without a phone:** Playwright (from any local install) can drive the built site at any viewport, with or without JS, under CPU throttling (`Emulation.setCPUThrottlingRate`), and in WebKit/Firefox. That's how the checks above were made.
