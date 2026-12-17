<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
  <img alt="heycamps" src=".github/assets/banner-light.svg" width="100%">
</picture>

<h3>From sketch to code to live product.</h3>

The personal site of Gabriel Carvalho, software engineer and architect.<br>
Next.js, React and a set of scenes drawn by hand on canvas.

[Run it](#run-it) · [The scenes](#the-scenes) · [Make it yours](#make-it-yours) · [How it works](#how-it-works)

</div>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.webp">
  <img alt="The top of the site: a lamp store goes from sketch to code to a working product page, above a floor of squares that runs out to colored lights" src=".github/assets/hero-light.webp" width="100%">
</picture>

This scene and the ones below were filmed from the site itself. There is no video or WebGL behind it, only 2D canvas, CSS and some perspective math.

## The scenes

### What I build

The last word of the headline is written in squares, like a contribution graph. Below it, each service has its own scene: a storefront taken apart into layers, a keyboard typing `react`, a sheet of light that answers a question, and a year of commits standing up as a city.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/services-dark.webp">
  <img alt="The headline &quot;I build&quot; followed by a word that keeps changing, above four animated tiles: Shopify, Next.js and React, AI integrations, and Architecture" src=".github/assets/services-light.webp" width="100%">
</picture>

### Things I've shipped

Projects circle over a floor that lights up under them. Drag the ring, throw it, or click a screen to bring it forward. Left alone, it drifts and slows down at each one.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/ring-dark.webp">
  <img alt="Three large project screens, OctoBot, nimbus and Adviso, circling slowly over a floor of lit squares" src=".github/assets/ring-light.webp" width="100%">
</picture>

### Say hey

One big key. Press it and light runs out across the floor as a short form opens. Press it again to send your message.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/key-dark.webp">
  <img alt="A giant keyboard key labeled &quot;hey&quot; being pressed, sending a ring of color across a floor of squares" src=".github/assets/key-light.webp" width="100%">
</picture>

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer and [pnpm](https://pnpm.io) 11.

```bash
git clone https://github.com/gabrielccarvalho/heycamps.git
cd heycamps
pnpm install
pnpm dev
```

Then open [localhost:3000](http://localhost:3000). Press <kbd>D</kbd> to switch between dark and light.

Everything runs without environment variables except the contact form, which sends through [Resend](https://resend.com). Put `RESEND_API_KEY` in `apps/web/.env.local` to try it, and change `FROM` in [`route.tsx`](apps/web/app/api/contact/route.tsx) to a domain you verified there.

| Command | What it does |
| :-- | :-- |
| `pnpm dev` | Starts the site and reloads as you edit |
| `pnpm build` | Builds the site for production, as static pages |
| `pnpm typecheck` | Checks types in every package |
| `pnpm lint` | Runs ESLint in every package |
| `pnpm format` | Formats the code with Prettier |

## Make it yours

Most of what you'd want to change is in [`apps/web/lib/content.ts`](apps/web/lib/content.ts).

| To change | Edit |
| :-- | :-- |
| Services and their scenes | `SERVICES` |
| Projects in the ring | `PROJECTS` |
| Where the background light sits in each section | `AIR` |
| Email, calendar and social links | `EMAIL`, `BOOKING`, `SOCIAL` |
| Automatic reply to a message | `RECEIVED`, [`apps/web/emails/received.tsx`](apps/web/emails/received.tsx) |
| Company logos | [`apps/web/lib/logos.ts`](apps/web/lib/logos.ts) |
| Headline and intro | [`apps/web/components/hero.tsx`](apps/web/components/hero.tsx) |
| Colors, type and spacing | [`packages/ui/src/styles/tokens.css`](packages/ui/src/styles/tokens.css) |

<details>
<summary><b>Add a project to the ring</b></summary>

<br>

Save a screenshot of 1210 by 743 pixels in `apps/web/public/img`, then add an entry to `PROJECTS`:

```ts
{
  title: "My project",
  text: "What it does, in about eight words.",
  image: "/img/my-project.webp",
  tone: "yellow", // green, yellow, orange or purple
  href: "https://example.com",
  target: "_blank",
}
```

Leave out `href` if the project is no longer online, and it appears without a button. The ring is made for two to six projects.

</details>

<details>
<summary><b>Draw a new scene</b></summary>

<br>

A scene is a function that paints one frame. `Stage` calls it with the size, the time in seconds and the colors of the current theme:

```tsx
import { Stage, type Draw } from "@workspace/ui/heycamps/stage"
import { css } from "@workspace/ui/lib/paint"

const pulse: Draw = (ctx, w, h, t, c) => {
  const r = 24 + Math.sin(t * 2) * 8
  ctx.fillStyle = css(c["glow-green"])
  ctx.beginPath()
  ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2)
  ctx.fill()
}

export const Pulse = () => <Stage draw={pulse} />
```

Keep the function outside the component. `Stage` starts over when it receives a new one.

</details>

<details>
<summary><b>Add a shadcn/ui component</b></summary>

<br>

```bash
pnpm dlx shadcn@latest add dialog -c apps/web
```

It lands in `packages/ui/src/components` and picks up the heycamps colors, because [`globals.css`](packages/ui/src/styles/globals.css) points shadcn's names at them.

</details>

## How it works

The repo is a [Turborepo](https://turborepo.com) monorepo. `apps/web` decides what the page says, and `packages/ui` decides how it looks and moves.

```mermaid
flowchart LR
  content["content.ts<br/>words, projects, lights"] --> page["apps/web<br/>Next.js page"]
  ui["packages/ui<br/>heycamps components"] --> page
  tokens["tokens.css<br/>dark and light"] --> ui
  paint["paint.ts, cells.ts<br/>color and pixel letters"] --> ui
  stage["Stage<br/>one canvas loop"] --> ui
```

```text
heycamps
├─ apps
│  └─ web                  the site
│     ├─ app               layout, page and fonts
│     ├─ components        hero, nav and theme
│     └─ lib               content and logos
└─ packages
   ├─ ui
   │  └─ src
   │     ├─ heycamps       the scenes and components
   │     ├─ lib            color math and pixel letters
   │     └─ styles         tokens and component styles
   ├─ eslint-config
   └─ typescript-config
```

**It only draws what you can see.** Scenes stop when they leave the screen, repaint about 30 times a second and cap the pixel density at 2.

**It respects reduced motion.** If your system asks for less movement, scenes hold still and the ring turns only when you turn it.

**Themes change live.** Canvases read their colors from CSS, so switching themes repaints them on the spot.

### The lights

Four colors, always in this order, so green and purple never touch. They light the scenes. Buttons and body text stay neutral.

| | Light | Dark theme | Light theme |
| :-: | :-- | :-- | :-- |
| <img src=".github/assets/green.svg" width="52" alt=""> | Green | `#3dfc9b` | `#12cf78` |
| <img src=".github/assets/yellow.svg" width="52" alt=""> | Yellow | `#f0f060` | `#eed21c` |
| <img src=".github/assets/orange.svg" width="52" alt=""> | Orange | `#ff9248` | `#ff8534` |
| <img src=".github/assets/purple.svg" width="52" alt=""> | Purple | `#a873ff` | `#9455ff` |

### Built with

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Tailwind CSS 4](https://tailwindcss.com) · [shadcn/ui](https://ui.shadcn.com) · [Turborepo](https://turborepo.com) · [Geist](https://vercel.com/font)

## Credits

Designed and built by Gabriel Carvalho. Find me on [GitHub](https://github.com/gabrielccarvalho), [LinkedIn](https://www.linkedin.com/in/gabrielcamposdecarvalho/) and [X](https://x.com/gabrielcdev).

The Geist fonts are under the [SIL Open Font License](apps/web/app/fonts/OFL.txt). The rest of the code has no open source license yet, so please ask before you reuse it.
