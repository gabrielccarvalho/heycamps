# About Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an `/about` page with an intro and a career timeline, and move the shared site chrome into the root layout.

**Architecture:** The atmosphere, skip link, nav, contact and footer move from `app/page.tsx` to `app/layout.tsx`. Two new presentational components, `Profile` and `Timeline`, go in `packages/ui/src/heycamps/`. Their styles go in `heycamps.css` and their content in `apps/web/lib/content.ts`. `Nav` gets a `pages` prop that renders after a divider.

**Tech Stack:** Next.js 16.4 (App Router), React, TypeScript, pnpm + turbo monorepo, plain CSS with tokens (`hc-` classes).

**Spec:** `docs/superpowers/specs/2026-12-16-about-page-design.md`

## Global Constraints

- Read the relevant guide in `apps/web/node_modules/next/dist/docs/` before using any Next API (AGENTS.md). Metadata: `01-app/03-api-reference/04-functions/generate-metadata.md`.
- Match the surrounding code: no semicolons, double quotes, `function` components with `cn()` and `...props`, one short comment only where the code can't speak, and `hc-` BEM-ish class names in `packages/ui/src/styles/heycamps.css` (one rule per line, as in the existing file).
- Copy uses the site's voice: short, plain, curly apostrophes (`’`). No resume phrasing ("Enhanced X through Y by Z").
- No certificates section. No pages other than `/about`.
- Commit messages are plain `feat:` or `fix:` lines with no Co-Authored-By or "Generated with" trailers.
- The repo has no test runner, and adding one for static pages is out of scope. Each task's gate is `pnpm typecheck && pnpm lint && pnpm build` from the repo root, followed by a browser check against `pnpm dev`.

## Review Focus

1. **Atmosphere sibling selector.** `.hc-air ~ * .hc-arrive` (heycamps.css:200) only animates elements that are later siblings of `Atmosphere`. After the move, `<Atmosphere>` and the page's `<main>` must still be siblings inside `<body>`, otherwise the home page's arrive animations silently stop. *Check (Task 1):* scroll the home page and confirm the Services and Work headings still fade in.
2. **Section links from `/about`.** Clicking "Work" on `/about` must land on the home page's Work section, below the sticky nav (`scroll-padding-top:128px`), not at the top of the page. *Check (Task 1):* do this in the browser.
3. **The content under the sticky nav.** `.top` has `margin-bottom:-72px`, so the hero slides under the nav. `/about` has no hero, so its first section needs its own top padding. *Check (Task 2):* the intro heading is fully visible at 320px and at 1440px.
4. **The mobile sheet.** At widths of 760px or less, the menu sheet lists the page links after a divider, and tapping About closes the sheet. *Check (Task 1):* do this at 375px.
5. **Light theme.** The timeline rail, the dates and the photo frame stay readable with `data-theme="light"`. *Check (Task 3):* toggle the theme on `/about`.

---

### Task 1: Shared chrome in the root layout and a split nav

**Files:**
- Modify: `apps/web/app/layout.tsx`
- Modify: `apps/web/app/page.tsx`
- Modify: `apps/web/components/site-nav.tsx`
- Modify: `apps/web/lib/content.ts`
- Modify: `packages/ui/src/heycamps/nav.tsx`
- Modify: `packages/ui/src/styles/heycamps.css`

**Interfaces:**
- Produces: `Nav` prop `pages?: NavLink[]`, and `PAGES: { label: string; href: string }[]` exported from `lib/content.ts`.

- [ ] **Step 1: Move the chrome.** Cut `<Atmosphere stops={AIR} />`, the skip link, `<SiteNav />`, `<Contact …>` and `<footer>` from `page.tsx` and paste them into `layout.tsx`, inside `ThemeProvider` and in the same order, with `{children}` where `<main>` was. `page.tsx` returns only `<main id="main">…</main>`. Move the imports with them.
- [ ] **Step 2: Add page links.** In `content.ts`, add `export const PAGES = [{ label: "About", href: "/about" }]`.
- [ ] **Step 3: `Nav` renders `pages`.** Add the `pages?: NavLink[]` prop. Render the page links in the same `<ul>` as the section links, after `<li className="hc-nav__gap" aria-hidden />`, and do this for both the desktop list and `.hc-nav__sheet`. CSS: on desktop, `.hc-nav__gap` is a 1px × 16px `var(--line)` rule centred vertically. Inside `.hc-nav__sheet` it becomes a horizontal 1px rule with vertical margin. Check which line token heycamps.css already uses for hairlines and use that one.
- [ ] **Step 4: Update `SiteNav`.** Set `home="/"`. Section hrefs become `` `/#${s.id}` ``. Add `pages={PAGES.map(p => ({ ...p, current: pathname === p.href }))}` using `usePathname` from `next/navigation`. Keep the IntersectionObserver as it is; it finds nothing on `/about`, which is fine.
- [ ] **Step 5: Verify.** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass. With `pnpm dev`, the home page should look and behave as before (Review Focus 1), the divider and "About" should show on desktop and in the 375px sheet (Review Focus 4), and `/about` should 404 for now.
- [ ] **Step 6: Commit.** `feat: share the site chrome across pages and split page links in the nav`

### Task 2: `/about` route and the `Profile` intro

**Files:**
- Create: `packages/ui/src/heycamps/profile.tsx`
- Create: `apps/web/app/about/page.tsx`
- Create: `apps/web/public/img/about/me.webp`
- Modify: `apps/web/lib/content.ts`
- Modify: `apps/web/app/layout.tsx` (title template)
- Modify: `packages/ui/src/styles/heycamps.css`, `apps/web/app/site.css`

**Interfaces:**
- Produces:
  ```ts
  export type ProfileFact = { value: string; label: string }
  function Profile(props: React.ComponentProps<"section"> & {
    photo: React.ReactNode   // the app passes a next/image, like Nav's `mark`
    title: React.ReactNode
    lead: React.ReactNode
    facts: ProfileFact[]
  }): JSX.Element
  ```
  Also `INTRO: { title: string; lead: string; facts: ProfileFact[] }` in `content.ts`.

- [ ] **Step 1: Photo.** Run `cwebp -q 90 -resize 800 800 "/Users/gabe/Pictures/profile/Pixel Art Smile at Starbucks.png" -o apps/web/public/img/about/me.webp`. Expected: the file exists and is under about 150 KB.
- [ ] **Step 2: Build `Profile`.** It renders a two-column grid with the photo on the left (rounded `var(--radius-lg)`, `image-rendering: pixelated`, square) and an `h1.display`, a `p.lead` and a `<dl>` of facts on the right (`dt` is the value in a heading style, `dd` is the label in muted text). At 760px or less it becomes a single column with the photo above the text. Add `hc-arrive` to the facts.
- [ ] **Step 3: Content.** Add `INTRO` to `content.ts` with this copy:
  - title: `Hi, I’m Gabe.`
  - lead: `I’m a software engineer in Natal, Brazil. For more than five years I’ve built web and mobile products for e-commerce, fintech and education companies in Brazil, France and the US.`
  - facts:
    - `{ value: "5+ years", label: "shipping web and mobile products" }`
    - `{ value: "Page one", label: "on Google after moving Cantoo from React to Next.js" }`
    - `{ value: "Millions", label: "of people using the credit tools I worked on at Boa Vista" }`
- [ ] **Step 4: The page.** `app/about/page.tsx` renders `<main id="main"><div className="w intro"><Profile …/></div></main>`, with `<Image src="/img/about/me.webp" alt="Pixel-art portrait of Gabe at a café" width={400} height={400} priority />` as the photo. Export `metadata = { title: "About", description: "…one sentence from INTRO.lead…" }`. In `layout.tsx`, change `title` to `{ default: "heycamps", template: "%s · heycamps" }`, after confirming the shape in the generate-metadata doc. Leave the OG and Twitter titles as they are. In `site.css`, `.intro` gets enough top padding to clear the nav (Review Focus 3); start from `padding-top: clamp(8rem,17svh,12rem)` to match `.hero .w`.
- [ ] **Step 5: Verify.** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass, and `/about` is listed as a static route. In the browser, `/about` should show the intro clear of the nav at 320px and 1440px, the tab title should read "About · heycamps", and About should be marked current in the nav.
- [ ] **Step 6: Commit.** `feat: add the about page with an intro`

### Task 3: `Timeline`

**Files:**
- Create: `packages/ui/src/heycamps/timeline.tsx`
- Modify: `apps/web/app/about/page.tsx`
- Modify: `apps/web/lib/content.ts`
- Modify: `packages/ui/src/styles/heycamps.css`

**Interfaces:**
- Produces:
  ```ts
  export type TimelineEntry = {
    company: string
    role: string
    period: string   // display text, e.g. "Nov 2024 – now"
    place: string
    notes: string[]
  }
  function Timeline(props: React.ComponentProps<"ol"> & { items: TimelineEntry[] }): JSX.Element
  ```
  Also `CAREER: TimelineEntry[]` in `content.ts`.

- [ ] **Step 1: Build `Timeline`.** It renders an `<ol className="hc-line">` with a thin vertical rail and a dot per entry. Each `<li>` shows the company as a heading, then the role and period, then the place in muted text, then the notes as a short `<ul>`. Add `hc-arrive` to each `<li>`. Add `.hc-line` to the selector list at heycamps.css:200 only if you use a class other than `hc-arrive`.
- [ ] **Step 2: Content.** Add `CAREER` to `content.ts`, newest first:
  - Fetchly Labs · Software Engineer · `Nov 2024 – now` · `Austin, US (remote)`
    - `Build fast Shopify and Next.js storefronts for e-commerce brands.`
    - `Write custom Shopify features in Liquid and the Shopify APIs that lift conversion.`
    - `Lead code reviews and mentor junior engineers.`
  - Boa Vista · Software Engineer · `Nov 2021 – Jul 2023` · `São Paulo, Brazil (remote)`
    - `Built the app’s secure areas in React Native, with biometric login and push notifications.`
    - `Brought Google Ads into Consumidor Positivo, opening a new revenue line.`
    - `Worked on debt renegotiation and credit tools used by millions.`
  - Cantoo · Software Engineer · `Jun 2020 – Oct 2021` · `Lille, France (remote)`
    - `Moved the site from React to Next.js and took it to Google’s first page.`
    - `Built one React Native Web app for app stores, browsers and desktop, for inclusive education.`
  - UFRN · Software Engineer Intern · `Mar – Jun 2020` · `Natal, Brazil`
    - `Built the React site and charts for a labor quality platform.`
  - iFeira · Software Engineer Intern · `Aug – Nov 2019` · `Natal, Brazil`
    - `Built dashboards and mobile apps for a grocery delivery service.`
- [ ] **Step 3: Add it to the page.** Below the intro, add `<section className="w part" id="career"><h2 className="display hc-arrive">Where I’ve worked</h2><Timeline items={CAREER} /></section>`. In `site.css`, `.part>.hc-line` gets `margin-top: var(--space-16)`, with `var(--space-8)` at 760px or less, mirroring `.part>.hc-orbit`.
- [ ] **Step 4: Verify.** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass. In the browser on `/about`, check 375px and 1440px in both themes (Review Focus 5). All five roles should show in order, and the rail should run from the first dot to the last.
- [ ] **Step 5: Commit.** `feat: add the career timeline to the about page`

### Task 4: Final pass

- [ ] **Step 1:** Re-read the full diff (`git diff main…HEAD`) and delete any comment a maintainer of this codebase wouldn't have written.
- [ ] **Step 2:** Walk Review Focus 1 to 5 once more on a production build (`pnpm build && pnpm --filter web start`).
- [ ] **Step 3:** Ask Gabe to review the copy. "Page one", "millions" and "lift conversion" come from the resume and haven't been checked independently. Also say that the Fetchly and Cantoo locations were marked "remote" as a guess.
