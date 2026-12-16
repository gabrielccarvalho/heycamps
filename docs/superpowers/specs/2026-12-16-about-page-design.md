# About page

## Why

heycamps is a one-page site pitched at potential clients. The About page lets a client who's interested see who's behind the work and how long they've been doing it. It's the first of several dedicated pages, so it also sets the pattern the others follow.

## Goals

- A new `/about` route with two sections: an intro (photo, short background, key results) and a career timeline.
- The site's shared parts (atmosphere, nav, contact, footer) live in one place, so later pages pick them up for free.
- The nav keeps the home-page section links apart from the page links.

## Non-goals

- Courses and certificates. Left out for now and may come back later.
- Any page other than About.
- A CMS or MDX. Content stays in `lib/content.ts`.

## Anti-goals

- Resume-speak. Bullets like "Enhanced X through Y by Z" don't belong in the site's short, plain voice.
- Duplicated page chrome between `/` and `/about`.

## Approaches

- **A. Shared layout plus new components (chosen).** The chrome moves out of `app/page.tsx` into the root layout. The intro and timeline become components in `packages/ui/src/heycamps/`, and their content goes in `apps/web/lib/content.ts`. This matches how `Services` and `Orbit` already work.
- **B. A copy of the home page.** Faster, but every chrome change would have to be repeated on each new page.
- **C. MDX.** Adds a dependency and a second way of writing content, for a page that's mostly layout rather than an article.

## Design

**Shared chrome.** `Atmosphere`, the skip link, `SiteNav`, `Contact` (still `id="contact"`) and the footer move from `app/page.tsx` into `app/layout.tsx`. Each page renders only its `<main>` content.

**Nav.**

```
[logo]  Services  Work  │  About        [theme] [Get in touch]
```

- `Nav` gets an optional `pages: NavLink[]` prop. Those links render after a thin divider, in both the desktop bar and the mobile sheet.
- Section links point to `/#services` and `/#work`. On the home page that's a same-document fragment jump, so it still scrolls. Anywhere else it navigates home. Home is `/`.
- `SiteNav` marks the current page link with `aria-current="page"` using `usePathname`.
- "Get in touch" stays `#contact`, which works on every page because the contact block is now shared.

**Intro.** A new component: the photo next to a heading and a short lead, followed by a few key results. The copy draws on the resume summary: 5+ years across e-commerce, fintech and edtech; the React → Next.js migration that took Cantoo to Google's first page; and the current storefront work at Fetchly. The photo is converted from `~/Pictures/profile/Pixel Art Smile at Starbucks.png` to `apps/web/public/img/about/me.webp`. It's pixel art, so it's scaled with `image-rendering: pixelated` to keep the edges crisp.

**Timeline.** A new component: an ordered list, newest first, with one entry per role. Each entry shows the company, role, dates, location and one to three short lines rewritten from the resume. The roles are Fetchly Labs (Nov 2024 to now), Boa Vista (Nov 2021 to Jul 2023), Cantoo (Jun 2020 to Oct 2021), UFRN (Mar to Jun 2020) and iFeira (Aug to Nov 2019). The July 2023 to November 2024 gap stays as the resume has it.

**Styling and motion.** Use the existing tokens and `hc-` class conventions in `heycamps.css`, plus the existing `hc-arrive` entrance.

**Metadata.** `/about` sets its own title and description. OG images are inherited.

## Left to the builder

- The exact visual treatment of the timeline markers and of the intro layout at each breakpoint.
- The final copy. It's drafted from the resume, and Gabe reviews it before shipping. Claims such as "first page on Google" are taken from the resume as written and haven't been checked independently.
