# heycamps design system

How heycamps looks, moves and speaks, written from the code as of 16 December 2026, including the uncommitted work on `feat/about-page`.

It replaces the [earlier design system artifact](https://claude.ai/artifact/PGVuUBDUvR7pfesXAXyh15) as the reference for this repo. The artifact's token values are unchanged here, and the `--cell-*` colors are new. Several rules and components have moved on, and [What changed since the artifact](#what-changed-since-the-artifact) lists them. If this file and the code disagree, the code is right and this file needs an edit.

- [The idea](#the-idea)
- [Where things live](#where-things-live)
- [Color](#color)
- [Type](#type)
- [Space, size and shape](#space-size-and-shape)
- [Layout](#layout)
- [Motion](#motion)
- [Components](#components)
- [Canvas scenes](#canvas-scenes)
- [Accessibility](#accessibility)
- [Voice and content](#voice-and-content)
- [Logo, icons and images](#logo-icons-and-images)
- [CSS conventions](#css-conventions)
- [Recipes](#recipes)
- [Known gaps](#known-gaps)
- [What changed since the artifact](#what-changed-since-the-artifact)

## The idea

A quiet, neutral page with neon lights very far behind it. The brand's material is the **square**: the contribution cell from a code host. Squares make the floors, the pixel words, the timeline rail, the portrait and the faint grid in the background.

Three rules explain most decisions:

1. **The page works with the lights off.** Text, buttons and surfaces are neutral. Color is light, and it falls on things.
2. **Scenes are rich because everything around them is plain.** No card borders, dividers, section backgrounds or decorative icons.
3. **If you notice the glow before the words, the glow is too strong.**

## Where things live

`apps/web` decides what the page says. `packages/ui` decides how it looks and moves.

| Path                                          | Holds                                                                           |
| :-------------------------------------------- | :------------------------------------------------------------------------------ |
| `packages/ui/src/styles/tokens.css`           | Every token, both themes, and the text style classes                            |
| `packages/ui/src/styles/heycamps.css`         | Styles for every `hc-` component                                                |
| `packages/ui/src/styles/globals.css`          | Tailwind, plus shadcn's names mapped to the tokens                              |
| `packages/ui/src/heycamps/`                   | The components                                                                  |
| `packages/ui/src/lib/paint.ts`                | Color math, the light sequence (`TONES`, `NEXT`), easing and noise for canvases |
| `packages/ui/src/lib/cells.ts`                | The pixel alphabet                                                              |
| `packages/ui/src/lib/columns.ts`              | Square columns on a floor, for canvases seen from above one corner              |
| `packages/ui/src/hooks/use-reduced-motion.ts` | Live reduced-motion preference                                                  |
| `apps/web/app/site.css`                       | Page layout: columns, section gaps, hero, intro, footer                         |
| `apps/web/app/layout.tsx`                     | Shared chrome: `Atmosphere`, skip link, nav, `Contact`, footer                  |
| `apps/web/lib/content.ts`                     | Words, projects, career, and where the background light sits                    |
| `apps/web/content/blog/`                      | The posts, one MDX file each                                                    |
| `apps/web/lib/posts.ts`                       | Reads the posts and stops the build when one is wrong                           |
| `apps/web/mdx-components.tsx`                 | What links, images and tables in a post turn into                               |

Import components by path: `@workspace/ui/heycamps/button`.

## Color

Dark is the default and light is an equal, so check every change in both. The theme is `data-theme` on `<html>`, stored under `heycamps-theme`. People switch it with the key in the nav or by pressing <kbd>D</kbd>. The system preference is ignored on purpose (`enableSystem={false}`).

### Neutrals

| Token             | Dark      | Light     | Use                                                        |
| :---------------- | :-------- | :-------- | :--------------------------------------------------------- |
| `--ground`        | `#0a0b0b` | `#f6f7f6` | Page background, set on `body` only                        |
| `--surface`       | `#101212` | `#ffffff` | Tiles, nav, menu sheet                                     |
| `--surface-inset` | `#161919` | `#f0f2f1` | Wells, code, secondary button face                         |
| `--line`          | `#242928` | `#dde1df` | Unlit squares, hairlines. Never the only edge of a control |
| `--border`        | `#65706c` | `#808986` | Control edges, link underlines, list bullets               |
| `--ink`           | `#edf1ef` | `#111413` | Primary text                                               |
| `--ink-muted`     | `#98a29e` | `#59625f` | Secondary text and metadata                                |
| `--action`        | `#edf1ef` | `#111413` | Primary button. It is ink, never a neon                    |
| `--on-action`     | `#0a0b0b` | `#ffffff` | Text on `--action`                                         |
| `--focus`         | `#b794ff` | `#6a35d9` | Keyboard focus                                             |

### Lights

| Token           | Dark      | Light     |
| :-------------- | :-------- | :-------- |
| `--glow-green`  | `#3dfc9b` | `#12cf78` |
| `--glow-yellow` | `#f0f060` | `#eed21c` |
| `--glow-orange` | `#ff9248` | `#ff8534` |
| `--glow-purple` | `#a873ff` | `#9455ff` |

- **The order is fixed:** green, yellow, orange, purple, or the reverse. Green and purple never touch, because they turn gray where they meet.
- **Pair each light with its neighbor.** `NEXT` in `paint.ts` gives green → yellow, yellow → orange, orange → purple, purple → orange. Use it instead of choosing pairs by hand.
- **Pass a tone, not a color.** Components take `tone="green"` and so on, and set `--hc-tone` and `--hc-tone-2` from it.
- **Never fill a button, panel or chip with a light**, or set body text in one.

Lights appear in these places and nowhere else:

| Place                                      | Component                                                                 |
| :----------------------------------------- | :------------------------------------------------------------------------ |
| Behind every page                          | `Atmosphere`                                                              |
| Behind the first screen                    | `Backdrop` on home, `.intro::before` on About                             |
| The trail of a diagram in a post           | `MindMap`, `Flow`                                                         |
| Inside scenes                              | `Services` tiles, `Process`, `Cases`, the floors of `Orbit` and `Contact` |
| One word of a title, in cells              | `Services`, `Lit`                                                         |
| The active step of the hero headline       | `.hc-steps`, mixed 72% with `--ink`                                       |
| The rail and stops of a timeline           | `Timeline`                                                                |
| The small square beside the chosen project | `Orbit` picker                                                            |
| Under a button while it is held            | `Button`                                                                  |

### Words written in light

| Token           | Dark      | Light     | Contrast on light `ground` |
| :-------------- | :-------- | :-------- | :------------------------- |
| `--cell-green`  | `#3dfc9b` | `#07935a` | 3.7                        |
| `--cell-yellow` | `#f0f060` | `#9a7f00` | 3.6                        |
| `--cell-orange` | `#ff9248` | `#d1540a` | 3.9                        |
| `--cell-purple` | `#a873ff` | `#7c3df0` | 5.2                        |

Pixel words and the active step of the hero headline use these. In dark they match the lights. In light they are deeper, because the lights are too pale to read on a white page. Use `--cell-*` for large words and `--glow-*` for scenes. They pass at 24px and up, so small text still needs the inks below.

### Colored text

| Token          | Dark      | Light     | Meaning                                      |
| :------------- | :-------- | :-------- | :------------------------------------------- |
| `--green-ink`  | `#4fe29b` | `#0b7547` | Available, done, passing                     |
| `--yellow-ink` | `#e4dc62` | `#746000` | Needs attention                              |
| `--orange-ink` | `#ffa264` | `#a8460a` | Failed, removed. Also shadcn's `destructive` |
| `--purple-ink` | `#b794ff` | `#6a35d9` | Highlights, code                             |

Use these for small status text, always with a word beside the color. The hero’s availability line uses `--green-ink`, and its words are `AVAILABLE` in `content.ts`; leave it empty to hide the line.

### Contrast

Measured against `ground` / `surface` / `surface-inset`. Text needs 4.5. Large text (24px and up) and control edges need 3.

| Token           | Dark               | Light               |
| :-------------- | :----------------- | :------------------ |
| `--ink`         | 17.3 / 16.5 / 15.5 | 17.3 / 18.5 / 16.5  |
| `--ink-muted`   | 7.5 / 7.2 / 6.7    | 5.9 / 6.3 / 5.6     |
| `--border`      | 3.8 / 3.7 / 3.4    | 3.3 / 3.6 / 3.2     |
| `--focus`       | 8.2 / 7.8 / 7.3    | 6.3 / 6.7 / 6.0     |
| `--green-ink`   | 11.9 / 11.4 / 10.7 | 5.4 / 5.8 / 5.1     |
| `--yellow-ink`  | 13.8 / 13.2 / 12.4 | 5.7 / 6.1 / 5.5     |
| `--orange-ink`  | 10.0 / 9.5 / 8.9   | 5.5 / 5.9 / 5.3     |
| `--purple-ink`  | 8.2 / 7.8 / 7.3    | 6.3 / 6.7 / 6.0     |
| `--glow-green`  | 14.6 / 14.0 / 13.1 | **1.9 / 2.1 / 1.8** |
| `--glow-yellow` | 16.3 / 15.5 / 14.6 | **1.4 / 1.5 / 1.3** |
| `--glow-orange` | 8.9 / 8.5 / 8.0    | **2.3 / 2.4 / 2.2** |
| `--glow-purple` | 6.2 / 5.9 / 5.5    | 3.9 / 4.2 / 3.7     |

`--line` is 1.2 to 1.3 everywhere, which is why it can't outline a control. The bold values are why words use `--cell-*` and not the lights.

## Type

Geist for almost everything, Geist Mono for a few jobs. Both are variable fonts served from `apps/web/app/fonts`. Use the classes, which are plain CSS in `tokens.css`, rather than Tailwind's text utilities.

| Class     | Size / line  | Weight | Tracking | Use                                                                       |
| :-------- | :----------- | :----- | :------- | :------------------------------------------------------------------------ |
| `display` | 56 / 60      | 600    | -0.04em  | The `h1` and every section title                                          |
| `title`   | 36 / 42      | 600    | -0.03em  | Names that stand alone in a section, such as a project                    |
| `heading` | 24 / 30      | 600    | -0.02em  | Names in a list: tiles, companies, years, links in the mobile menu        |
| `lead`    | 18 / 28      | 400    | -0.01em  | The main line of a timeline entry. Turns mono under a headline, see below |
| `body`    | 16 / 26      | 400    | normal   | Running text                                                              |
| `small`   | 14 / 20      | 500    | normal   | Buttons, nav, metadata, footer                                            |
| `caption` | 13 / 18      | 400    | normal   | The smallest text. Today only the tags in the `layers` scene              |
| `code`    | 14 / 22 mono | 400    | normal   | Real code, commands, file names. `.prose` sets the same size in posts     |
| `label`   | 16 / 24 mono | 400    | normal   | The line above the company logos                                          |

At 760px and below:

| Text                                 | Size / line |
| :----------------------------------- | :---------- |
| `display`                            | 44 / 48     |
| `display` in the home hero           | 38 / 44     |
| `display` in the `Services` sentence | 44 / 52     |
| Tile names and case titles           | 20 / 26     |
| Tile text and project captions       | 14 / 20     |

Rules:

- **Mono under a headline.** The paragraph below a hero, intro, section or contact title is Geist Mono at 16 / 26. Put `lead` on it, and `site.css` does the rest inside `.hero`, `.part`, `.intro`, `.story` and `.hc-contact__text`.
- **One big thing at a time.** Items listed under a `display` title are named in `heading`, not `title`. On phones `title` is too close to `display` (36 against 44) to read as a level below it.
- **Headlines stay at 600.** For more emphasis, add space.
- **No eyebrows.** A section starts with its title. `Companies` is the exception, because its label is all the text it has, and so is a post, which shows its tag and date above the title.
- **Balance and wrap.** Headlines use `text-wrap: balance` and paragraphs `pretty`. Keep text under about 70 characters a line.
- **Figures that line up** use `font-variant-numeric: tabular-nums`, as the timeline years do.

### Pixel words

A word in a title can be written in cells. `Lit` does it for any title, and `Services` has its own animated version.

- One word per title, and one such title per section.
- Only `a` to `z`, spaces and periods. Everything is drawn lowercase, so "Gabe" shows as "gabe", and any other character leaves a gap.
- A letter is seven cells tall plus two for descenders, at `0.107em` per cell. It scales with the title and matches Geist's height.
- Never use it for buttons, body text, labels or loading states.

Current words: "shipped" in yellow, "look" in orange, "easier" in green, "stores" in yellow, "notice" in orange, "Gabe" in orange, "worked" in green, "building" in purple, "learned" in green. The first three case titles show theirs on their own posts, and any post can light its last word with `lit`.

## Space, size and shape

Base unit 4px.

| Token        | Value | Use                                                 |
| :----------- | :---- | :-------------------------------------------------- |
| `--space-1`  | 4px   | Title to its line of text                           |
| `--space-2`  | 8px   | Inside controls, icon to label                      |
| `--space-3`  | 12px  | Related rows, tile gap on phones                    |
| `--space-4`  | 16px  | Between buttons, page gutter on phones              |
| `--space-6`  | 24px  | Tile gap and padding, title to lead                 |
| `--space-8`  | 32px  | Page gutter, lead to buttons                        |
| `--space-12` | 48px  | Title to its content, footer padding                |
| `--space-16` | 64px  | Between timeline entries                            |
| `--space-24` | 96px  | Between sections on phones                          |
| `--space-40` | 160px | Between sections                                    |
| `--space-64` | 256px | Above the section after `.intro`, clear of its glow |

| Token           | Value  | Use                                                                      |
| :-------------- | :----- | :----------------------------------------------------------------------- |
| `--radius-sm`   | 6px    | Timeline stops                                                           |
| `--radius-md`   | 10px   | Buttons and company logos. Small buttons use 8px                         |
| `--radius-lg`   | 14px   | Tiles, nav, menu sheet                                                   |
| `--radius-full` | 9999px | Chips, such as a post’s tag                                              |
| `--content`     | 64rem  | Widest the content gets                                                  |
| `--haze`        | 0.13   | Strength of the glow behind a scene. The active tile uses 1.7 times that |

**Depth** comes from the step between `ground` and `surface`, from the side of a key, and from light. Tiles have no shadow or border. `--shadow-box` is there for menus and floating panels, though the nav sheet still sets its own shadow.

**Cells.** A square is about 82% of its pitch, with corners rounded by about 22% of its size. Keep those proportions and any new field of squares will look related.

## Layout

| Class in `site.css` | Does                                                                     |
| :------------------ | :----------------------------------------------------------------------- |
| `.w`                | The centered column: `--content` plus gutters of 32px, or 16px on phones |
| `.part`             | A section: 160px above it (256px after `.intro`), 96px on phones         |
| `.part.over`        | Same, with title and lead centered over a scene                          |
| `.met`              | The company logos, close under the hero                                  |
| `.row`              | A wrapping row of buttons, 16px apart                                    |
| `.intro`            | Picture and words side by side, stacked on phones                        |
| `.hero`             | The first screen of home                                                 |
| `.end`              | The shared contact section                                               |
| `.story`            | A page that opens with its title: the blog and its posts                 |
| `.facts`            | One slot per fact in a project post, with a hairline between them        |
| `.cover`            | The picture or scene between a post's header and its text                |
| `.prose`            | The text of a post, in one column of at most 42rem                       |
| `.foot`             | The footer                                                               |

- Content stays inside `.w`. Scenes run past it to the full window with `width: 100vw; margin-left: calc(50% - 50vw)`. `body` and `main` clip the overflow.
- Sections have no background, border or divider. `Atmosphere` joins them. The exceptions are the first screens (`Backdrop` on home, `.intro::before` on About) and posts, where a hairline closes the header unless a picture, a scene or the facts do.
- One bento per page, and never two grids of cards in a row.
- Alternate loud and quiet. A scene is followed by open space.

### Page structure

```text
layout.tsx   Atmosphere → skip link → SiteNav → {page} → Contact → footer
/            Hero (Backdrop + Process) → Companies → Services → Orbit → Cases
/about       Intro (Portrait) → Timeline → Working together
/blog        Title → PostFilter → Posts
/blog/tag/<tag>  The same page, with the posts of one tag
/blog/<slug> Tag and date, title, lead, facts → cover → prose. One page per file in content/blog
```

Pages render only `<main id="main">`. The nav, contact section and footer come from the layout, so never repeat them.

### Breakpoints

760px is the main one, and layouts change there. The others each belong to one component:

| Width    | What changes                                                             |
| :------- | :----------------------------------------------------------------------- |
| ≤ 1099px | The hero screen stops swaying                                            |
| ≤ 1000px | `Contact`: the key moves below the words                                 |
| ≤ 760px  | Gutters, type, section gaps, stacked layouts, nav links move into a menu |
| ≤ 440px  | Nav: the theme key moves into the menu                                   |
| ≤ 350px  | Nav: the logo image hides and the name stays                             |

Tiles also use container queries at 480px, so their scenes fit the tile and not the window. Don't add a breakpoint until `clamp()` or a container query has failed.

### Layers

`Atmosphere` is at -1, the nav at 10 and the skip link at 20. Each scene sets `isolation: isolate`, so z-indexes inside it stay inside it.

## Motion

| Token          | Value                            | Use                            |
| :------------- | :------------------------------- | :----------------------------- |
| `--time-quick` | 160ms                            | Hover and press                |
| `--ease-out`   | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Anything that answers a person |
| `--ease-drift` | `cubic-bezier(0.45, 0, 0.55, 1)` | Loops and slow changes         |

- **Content fades, it doesn't slide.** `hc-arrive` ties opacity to the scroll. Add the class to a title or lead.
- **Pixel words and the timeline light up with the scroll.** They use CSS `animation-timeline: view()`. Browsers without it show the finished state.
- **Scenes play by themselves** when they are on screen. Never make someone hover to see one move.
- **Light doesn't react to the pointer.** Hover changes are neutral. The one exception is light escaping from under a button while it is held.
- **Only things you can click respond to hover.**
- No stars, particles, parallax or bounce.

What moves, and how it behaves with reduced motion:

| What              | Timing                                  | Reduced motion                          |
| :---------------- | :-------------------------------------- | :-------------------------------------- |
| `Atmosphere`      | Follows the scroll, slow sway           | Changes only with the scroll            |
| `Backdrop` floor  | Continuous, slow                        | Still                                   |
| `Process`         | Next stage every 3s, with a 1.2s wash   | Shows the finished product              |
| `Companies` belt  | 144s loop, pauses under the pointer     | Still, wrapped onto lines               |
| `Services` word   | Holds 1.7s, changes over 1.3s           | Still. Choosing a tile still changes it |
| `Services` scenes | Loops of 2.4s to 8s, plus canvases      | Still, with the keys lit                |
| `Orbit` ring      | Slow drift that lingers on each screen  | Turns only when asked                   |
| `Cases` scenes    | Loops of 4s to 18s                      | Still                                   |
| `Contact` key     | Presses itself about every 5.5s         | Rests                                   |
| `Portrait`        | Settles in 1.8s, then its edges shimmer | Settled                                 |
| `Lit`, `Timeline` | Follow the scroll                       | Fully lit                               |
| `hc-arrive`       | Follows the scroll                      | Visible from the start                  |

## Components

All of these are in `packages/ui/src/heycamps`. The props listed are the ones you choose. Most also accept `className` and the usual HTML attributes.

### Button

A key. It has a side, goes down when pressed, and light escapes from under it while it is held.

| Prop       | Values                           | Notes                                                     |
| :--------- | :------------------------------- | :-------------------------------------------------------- |
| `variant`  | `primary` (default), `secondary` | One primary per view, not counting the nav's              |
| `size`     | `regular` 44px, `small` 36px     | `small` is for the nav                                    |
| `arrow`    | boolean                          | For buttons that take the person somewhere                |
| `href`     | string                           | Renders a link                                            |
| `disabled` | boolean                          | Rests pressed down. Renders a `<button>` even with `href` |

- Label it with what happens: "Start a project", "See my work", "Email me". Two or three words, sentence case.
- Regular keys keep 4px of margin under them for the side of the key, small ones 3px. Don't remove it.
- No glow at rest or on hover.

```tsx
<div className="row">
  <Button href="#contact" arrow>
    Start a project
  </Button>
  <Button href="/#work" variant="secondary">
    See my work
  </Button>
</div>
```

### TextLink

Ink text with a `--border` underline that firms up to `--ink` on hover. Link the words that say where it goes. Use `arrow` only when the link stands on its own line.

### Nav

`SiteNav` in `apps/web` wraps it and supplies the content.

| Prop                   | Notes                                                                                                       |
| :--------------------- | :---------------------------------------------------------------------------------------------------------- |
| `links`                | Sections of the home page. Marked with `aria-current="location"`                                            |
| `pages`                | Separate pages, shown after a thin divider. Marked with `aria-current="page"`, also on the pages under them |
| `action`               | The button on the right, visible at every width                                                             |
| `mark`, `name`, `home` | Logo, name and where they lead                                                                              |
| `onThemeChange`        | Saves the theme after the key is pressed                                                                    |

- The current link is marked by ink alone, with no dot or underline.
- Below 760px the links move into a sheet. It closes on a choice, on Escape (focus returns to the menu key) and on a press outside.
- Keep labels to one word.
- The gap between links shrinks to 16px just above 760px, where five links only just fit. A sixth needs a new plan.

### Atmosphere

One fixed canvas behind the whole page: two pools of light that move and change color between sections, with squares faintly visible where they fall. Render it once, in the layout.

It takes `stops`, which live in `AIR` in `content.ts`:

| Field             | Notes                                                  |
| :---------------- | :----------------------------------------------------- |
| `id`              | The `id` of the section it belongs to                  |
| `at`              | Which point of the section counts, 0 to 1. Default 0.5 |
| `tones`           | Two lights that sit next to each other in the sequence |
| `first`, `second` | Center of each light on screen, x and y from 0 to 1    |

- One stop per section, or two for a long one.
- List stops in page order. They are read in array order and are not sorted.
- Stops for sections missing from the current page are skipped, so all pages share one list.
- Put the light beside or below the text, and move it from one stop to the next.

### Backdrop

A floor of squares running out to four lights on the horizon. Use it once, as the first screen of home. Keep text in the upper 60%, clear of the line where the lights sit.

### Process

The hero screen: one lamp store going from sketch to code to live product. `onStep` reports 0, 1 or 2, and the headline (`.hc-steps`) lights the matching line in purple, orange, then green.

The sketch, the code and the product describe the same page, so change all three together. It is hidden from screen readers because the headline says the same thing.

### Companies

One row of logos in `--ink-muted`, drifting across the full window. Logos live in `apps/web/lib/logos.ts`.

- Use each company's own artwork, trimmed, with fills and styles removed. Never redraw one.
- Set `height` by eye so they look equal. Today's range is 23 to 33px.
- Keep at least five. Fewer leaves a gap on wide screens.
- The `art` string is injected as raw SVG, so it must only ever come from this repo.

### Services

"Let’s build your …", with the last word in cells, above a bento of four scenes. Home page only.

- Exactly four `items`. The slots are wide, small, small, wide.
- Each `word` is singular and finishes the sentence truthfully, in 11 letters or fewer.
- Each `title` names something a client can hire for, such as "Shopify stores", not only a technology.
- Built-in scenes: `layers` and `skyline` for wide tiles, `keys` and `silk` for small ones. You can also pass your own element.
- Scenes play all the time. The tile being named gets a little more light. Choosing a tile jumps to its word and stops the rotation.
- On phones each tile is a short row with words on the left and the scene on the right, so all four nearly fit on one screen.

### Orbit

Finished projects as large screens, circling over a floor that lights up under them.

| Field                      | Notes                                                                            |
| :------------------------- | :------------------------------------------------------------------------------- |
| `title`, `text`            | The name, and what it does in about eight words                                  |
| `image`                    | 1210 × 743, without browser chrome. Without one, a neutral stand-in shows        |
| `href`, `target`, `action` | The live site and its button label. The label defaults to "Visit" and the title  |
| `note`                     | Takes the button's place when the project is offline, such as "No longer online" |
| `tone`                     | Lights the floor under that screen. Give neighbors different tones               |

- Two to six projects, once per page.
- It can be dragged, thrown, or turned by choosing a screen or a name in the list below. A throw always lands on a screen.
- Reaching a project's button with the keyboard brings it to the front.

### Cases

The projects named in `FEATURED` in `content.ts`, one row each: a patch of floor that tells the story, beside its title, client and one sentence. The sides swap on every row, and the whole row is the link.

| Field    | Notes                                                                                                                                            |
| :------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`  | The story, not the client. In `title`, or 20 / 26 on phones                                                                                      |
| `client` | Who it was for, in muted `small`                                                                                                                 |
| `scene`  | `made`: a sofa rebuilt in new sizes and colors. `twins`: a change to one theme shows on two shops. `ping`: a square on the graph sends a message |
| `tone`   | Lights the scene, running to the next light                                                                                                      |

On phones each case is a short row with words on the left and the scene on the right, so all three fit on one screen. The sentence is left out there, because the story opens with it.

The scene acts out the title, so someone who skips the words still gets the point. A project needs its own scene to appear here. Write it with `patch()`, which asks for the height and light of one square at a time. Projects that only live on the blog can use an image instead.

`Scene` draws one of these on its own, from a `name` and a `tone`. It fills the height it is given.

### Posts

The blog's grid: three columns, then two, then one, without a breakpoint. Each post is an `hc-tile`, lit by its `tone`, with an optional picture or scene at 16:10, then its tag and month, the title in `heading` and one sentence. The whole tile is the link and gets a little more light under the pointer.

With no picture or scene, the tag and title open the tile and the sentence closes it, so it holds its own beside a tall neighbor.

`PostTag` puts the tag in a chip with the date beside it, on tiles and above a post’s title. Above a title the chip is a link to the other posts with that tag, through `href`.

`PostFilter` is the row of tags above the grid, with a square that lights up beside the current one, like the project names in `Orbit`. Each tag is a link to its own page, such as `/blog/tag/dev-stories`, so it can be shared and opened in a new tab. `PostIndex` in `apps/web` draws `/blog` and the tag pages.

A tag gets its page once it has a post, and the row and the pages appear once two tags do. Until then the chip above a title leads to `/blog`.

### Prose

`.prose` in `site.css` styles what Markdown makes: headings, lists, task lists, quotes, rules, tables, images, footnotes and code. The text is `--ink`, because people read it for minutes. `--ink-muted` is for file names and line numbers.

- `##` and `###` headings link to themselves and show a # under the pointer, so a section can be shared. Don’t put a link inside one.
- Code blocks and wide tables scroll inside their own box. Code is colored at build time with `github-dark-default` and `github-light-default`, which keep every token above 4.5:1 on `--surface`.
- After the language, `title="cart.ts"` names the file, `{2}` marks a line and `showLineNumbers` numbers them.
- Images take their size from the file, so nothing moves as they load.

### CodeBlock

The `pre` of a post, with a Copy button over its corner. Long lines scroll clear of the button. If the browser refuses to copy, the code is selected instead.

### MindMap and Flow

Pictures of an idea for a post, made of real text and a trail of small squares. Import them from `@workspace/ui/heycamps/diagram` at the top of the file.

- `MindMap` shows one idea, its `root`, and what it breaks into: two to four `branches`, each with a `title` and one to three short `items`.
- `Flow` shows `steps` in order and, if they differ, up to three `ends`. A step is a `title` and one sentence in `text`.
- Both need a `caption`, which says what the picture shows, and take the post’s `tone`. The trail uses `--cell-*`, so it can be seen in light.
- With 560px of room the branches sit beside the root and the endings side by side. With less, everything hangs from one trail on the left.
- Use one when the shape is the point, such as a decision or many parts of one problem. For a comparison, write a table.

### Lit

A pixel word inside a title. It lights up from left to right as it scrolls into view.

```tsx
<h2 className="display hc-arrive">
  Things I’ve <Lit tone="yellow">shipped</Lit>
</h2>
```

`children` must be a plain string. `tone` defaults to green, and the gradient runs to the next light. Screen readers get the real word. The limits in [Pixel words](#pixel-words) apply.

### Portrait

Turns one square picture into squares that settle into place and crumble at the edges. Give it a single `next/image` child of at least 800 × 800. The plain picture shows until the canvas is ready, or if it never is. The squares spill 16% past the picture on every side, so leave room around it.

### Timeline

A rail of squares down the middle, from now into the past, lit as far as the reader has scrolled. Roles alternate sides, the first on the right. On phones the rail moves to the left and every role sits beside it.

| Field                      | Notes                                                                                    |
| :------------------------- | :--------------------------------------------------------------------------------------- |
| `company`, `role`, `place` | Company in `heading`, the role below it in full ink, then the place in muted `small`     |
| `logo`                     | Square company logo, left of the name. See [images](#logo-icons-and-images)              |
| `period`                   | Shown as written: "Nov 2024 – now". Stands above the company                             |
| `alongside`                | Optional. The role was held during the one before it, so it starts partway down that one |
| `highlight`                | The one thing to remember about the role                                                 |
| `notes`                    | Optional, one to three short lines: what was built, then what it changed                 |
| `within`                   | Optional. A company of the same group the role moved to, on a panel inside the entry     |

The current role first, then newest first. A move between companies of one group stays one entry, with the second company in `within`, so it doesn’t read as a short job. Stops follow the light sequence, and everything from the fourth entry on is purple. Pass `title` as a node so it can hold a `Lit` word. The component renders the `h2` itself.

### Contact

The closing section: an invitation on the left and a giant "hey" key on the right. It comes from the layout on every page.

- At rest there are only words, two buttons and the key. The form and the calendar stay closed until someone asks for one.
- "Write a message" puts a form in the place of the text and buttons, under the title. "Book a call" puts the calendar in the place of all the words. "Back" or Escape returns, and a half-written message is kept.
- Nothing ever covers the key. It is what the section is about.
- The key does what the main button does: it opens the form, then sends it. Holding either one pushes the key down.
- The key stays down while the message is on its way. Then the form closes and the key reads "sent".
- `endpoint` receives the message and answers 2xx when it was sent. It is `/api/contact`, which sends it to `EMAIL` through Resend after a BotID check.
- The sender then gets an automatic reply, described under [Email](#email).
- `booking` is a Calendly event page, `BOOKING` in `content.ts`. While it is empty the section offers only the form.
- The line under the buttons offers `email`, then confirms a sent message. Errors appear in the form.
- Ask for an email and a message, nothing more. Every extra field costs messages.
- Calendly ignores colors on the free plan, so a CSS filter turns its white page into `--surface` and its blue into purple. Check both themes if Calendly changes its design.
- `title` is an invitation and `children` is one short sentence that lowers the effort.
- `word` is three or four letters.
- Its ring of light is the loudest moment on the site, so nothing else should compete with it.

### Email

`Received` in `apps/web/emails` is the automatic reply to a message. Its words are `RECEIVED` in `content.ts`.

- Dark only, with the hex values of the dark tokens, because mail clients can’t read ours. The order is the site’s: logo, title with one word in cells, mono text, one key, links.
- The title is `hello.gif` in `public/img/email`, because mail clients don’t show SVG. Its first frame is the finished title, for clients that don’t animate. `hello.png` is that frame, for people who prefer less motion where the client supports it.
- The words of the title are drawn in both files, so changing `heading` means drawing them again.
- Use tables and inline styles, and PNG or GIF instead of WebP.
- Don’t promise a reply time, and never quote the message back. Anyone can type someone else’s address into the form.

### Field

`.hc-field` in `heycamps.css`, a `label` around its name and an `input` or `textarea`. A button is a key that stands up, and a field is a well that sinks in: `--surface-inset`, a `--border` edge and a soft shadow inside the top.

- The name sits above in `small`. Don’t use a placeholder in its place.
- The text is `body`, because iOS zooms in on anything smaller than 16px.
- `aria-invalid` turns the edge to `--orange-ink`. Say what is missing in words nearby, and move the focus to the field.

### shadcn/ui

`globals.css` points shadcn's color names at the tokens, so new components arrive in the right colors:

```bash
pnpm dlx shadcn@latest add dialog -c apps/web
```

They land in `packages/ui/src/components`. Colors match but shapes don't: the generated `button.tsx` has 16px corners and no key side. Use `heycamps/button` for buttons and restyle anything else before it ships.

## Canvas scenes

`Stage` runs every scene that fills a box. Give it a `Draw` function:

```ts
type Draw = (ctx, w, h, t, c) => void
```

`w` and `h` are CSS pixels, `t` is seconds and `c` holds the theme's colors as RGB arrays, plus `c.dark`, `c.font`, `c.mono`, and `c.toneA` and `c.toneB` from the nearest tile.

`Stage` handles the pixel ratio (capped at 2), a rate of about 30 frames a second, pausing off screen, repainting on resize and theme change, and holding still for reduced motion. `Atmosphere`, `Portrait` and the `Services` word run their own loops. A new loop needs to cover the same list.

When drawing a scene:

- Keep the `Draw` function outside the component or memoize it. `Stage` restarts when it receives a new one.
- Read colors from `c`, never hard-code them, and branch on `c.dark` where the themes need different strengths.
- Use `grain(x, y)` for randomness. It gives the same value every frame, while `Math.random()` would flicker.
- Make it look right at `t = 6`, the frame people with reduced motion see.
- Build from squares or bars with real depth, fill the box edge to edge and move slowly.
- Tell one short story. A small snippet in an empty tile isn't a scene.
- Wrap it in an `aria-hidden` element and say the same thing in text nearby.

## Accessibility

- **Focus.** Buttons, nav links, text links and the project list use `outline: 2px solid var(--focus); outline-offset: 4px`. Tiles use an inset ring, since they clip their content. Use the outline for anything new.
- **Targets.** At least 44px to press. Small keys and footer links look smaller, so an invisible `::after` extends them to 44px. Leave 8px between small keys so those areas don't overlap.
- **Scenes are decorative.** They are `aria-hidden`, and the words beside them carry the meaning.
- **Drawn words have real text.** Use `hc-services__sr` for visually hidden text.
- **Headings.** One `h1` per page, an `h2` per section and an `h3` per item.
- **State is announced.** `aria-pressed` on tiles and project names, `aria-current` in the nav, `aria-expanded` on the menu key, and `role="status"` when a message is sent or fails.
- **Color never carries meaning alone.**
- **Skip link.** It points to `#main`, so every page needs `<main id="main">`.

## Voice and content

- The name is lowercase: heycamps. Everything else is sentence case.
- "I" speaks to "you": "I plan, design and build Shopify and Next.js stores, and the web apps and AI tools around them."
- Say what was built and for whom. Skip "passionate", "cutting-edge" and resume phrasing like "Enhanced X through Y".
- Job descriptions on About keep to what the resume and LinkedIn profile claim, in plain words. When a client can’t be named, describe the product and leave the restriction out.
- About dates the career with “since 2019”, not a number of years.
- Project posts never name a client, or give a detail that would identify one. State what was built, and give a number only when it can be backed up.
- No emoji and no exclamation marks.
- Use curly apostrophes (I’ve) and en dashes in ranges (Nov 2021 – Jul 2023).
- Links that leave the site get `target="_blank"` and `rel="noopener noreferrer"`.

| Text               | Length                          |
| :----------------- | :------------------------------ |
| Section title      | Two to seven words              |
| Lead               | One to three sentences          |
| Tile text          | One sentence                    |
| Project text       | About eight words               |
| Timeline highlight | One sentence                    |
| Timeline notes     | One to three, one sentence each |

## Logo, icons and images

**Logo.** The "hey" key at `apps/web/public/img/logo.webp`, shown 28px tall beside the name. The name is Geist 600 at 20px with -0.05em tracking. The key is white in both themes, so light theme adds a hairline shadow around it. Don't recolor, rotate or flatten it.

**Icons.** Drawn inline on a 16 × 16 grid in `currentColor`, with 1.5 to 1.75 strokes. There are four: arrow, sun, moon and menu/close. `lucide-react` is installed but the heycamps components don't use it. Match the stroke if you bring one in, and don't decorate headings with icons.

**Images.**

| Image          | Size               | Format |
| :------------- | :----------------- | :----- |
| Project screen | 1210 × 743         | WebP   |
| Post image     | 1600 × 1000        | WebP   |
| Portrait       | 800 × 800          | WebP   |
| Company logo   | 100 × 100          | WebP   |
| Share image    | 1200 × 630         | PNG    |
| App icons      | 192 and 180 square | PNG    |

**Share images of posts.** `opengraph-image.tsx` beside the post page draws one per post at build time: its title, its lit word and a floor of squares in its `tone`. It can’t read the tokens, so it repeats the dark ones.

**Company logos.** In `apps/web/public/img/companies`, shown as 48px squares with `--radius-md` corners and a `--border` outline, so light logos keep their edge on a light page. Keep their own colors and background. The company name is always beside them, so `alt` is empty.

## CSS conventions

- `hc-` prefix, `__` for parts and `--` for variants: `hc-key`, `hc-nav__sheet`, `hc-key--small`.
- State goes in data or ARIA attributes (`data-on`, `data-tone`, `aria-pressed`), not in extra classes.
- Values that change per element go through custom properties: `--hc-tone`, `--hc-cols`, `--n`.
- Component styles go in `heycamps.css` and page layout in `site.css`.
- **These files are not in a CSS layer, so they beat Tailwind utilities.** `className="p-0"` on a `Button` does nothing. Add a variant in `heycamps.css` instead.
- Derive shades with `color-mix()` from tokens. Raw colors belong only to things that aren't part of the interface, like the lamp in `Process`.
- Start every stylesheet block with a short comment saying what the thing is.
- Put scroll-driven animation inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, so the resting style is the finished state.

## Recipes

### Write a post

Add one file to `apps/web/content/blog`. Its name is the address, so `faster-carts.mdx` is `/blog/faster-carts`. The grid, the sitemap, the RSS feed, the search metadata and the share image pick it up.

````mdx
export const post = {
  title: "Making a cart feel faster",
  lit: "faster",
  tag: "Tech",
  date: "2027-01-15",
  text: "What I changed when a cart took two seconds to open.",
  tone: "orange",
  image: {
    src: "/img/blog/faster-carts.webp",
    alt: "The cart, open on a phone",
  },
}

The first paragraph.

## A heading

```ts title="cart.ts"
const open = true
```
````

- `title`, `tag`, `date` and `text` are needed. `tag` is `Tech`, `Dev Stories` or `Projects`.
- `lit` is the last word of the title, drawn in cells, in lowercase a to z. `tone` is its light, green if left out.
- `image` is a file in `apps/web/public`. It shows on the card and under the header. Without one, a project shows its scene in both places.
- A project adds `project`, with its `client`, its `facts` and, if it has them, a `scene` and a link (`href` and `action`). Copy `octobot.mdx`.
- Start headings at `##`, because the title is the `h1`.
- A component can be imported at the top of the file and used in the text. For a diagram, copy one from `octobot.mdx`.
- A project post goes from the problem to the real issue, what was built, what went wrong and what it changed. Check every claim against the code, and say what the work does not do.
- A mistake in these details stops the build and names the file and the field. So does an image in the text that isn’t in `public`.

### Add a page

1. Create `apps/web/app/<name>/page.tsx` that renders `<main id="main">` and nothing from the shared chrome.
2. Open with an `h1` in `display`, then sections as `<section className="w part" id="…">`.
3. Add it to `PAGES` in `content.ts`.
4. Add a stop for each section to `AIR`, in page order and before `contact`.
5. Set metadata as `/about` does. `title` gets the "· heycamps" suffix by itself, but `openGraph` and `twitter` need their own title and description.
6. Check both themes at 320, 390, 760 and 1440px, then with reduced motion.

The nav uses plain links, so each page is a full load. If you move it to `next/link`, `SiteNav` has to observe its sections again after each navigation, because today it does that only once.

### Add a section

1. Title in `display hc-arrive`, with at most one `Lit` word.
2. An optional `lead`, then the content.
3. No background, border or eyebrow.
4. If the section before it is a scene, make this one quiet.

### Add a component

1. Create `packages/ui/src/heycamps/<name>.tsx` with a named export. Accept `className` and spread the remaining props.
2. Add its styles to `heycamps.css` under one `hc-` name.
3. Take content as props. Words belong in `content.ts`.
4. Use tokens for every color, gap and radius, and `tone` for light.
5. Add `"use client"` only if it needs state, effects or a canvas.
6. Describe it in this file.

### Before merging

- [ ] Works in dark and light
- [ ] No sideways scroll at 320px
- [ ] Every control can be reached and seen with the keyboard
- [ ] Makes sense with reduced motion on
- [ ] Green and purple don't touch
- [ ] `pnpm typecheck`, `pnpm lint` and `pnpm build` pass

## Known gaps

Found while writing this and not fixed.

1. **Tokens nobody uses.** `--shadow-box`, `--focus-ring` and the yellow and purple inks.
2. **Tailwind `@source` paths.** Two lines in `globals.css` point to `packages/apps` and `packages/components`, which don't exist. The app's own path is one level higher: `../../../../apps`.
3. **Reduced motion is read once by the canvases.** `Stage`, `Atmosphere`, `Portrait`, `Orbit` and the `Services` word notice a change only after a reload. `Process` follows it live.
4. **`hc-services__sr` is shared.** `Lit` and `Contact` use it too, so it deserves a general name.
5. **The nimbus screenshot is 1120 × 688** and the others are 1210 × 743. The proportions match, so it is only slightly softer.
6. **The phone menu has no entrance.** `.hc-nav__sheet` asks for an animation called `hc-in`, which isn't defined, so the menu just appears.

## What changed since the artifact

The artifact describes the first version of the system. Where they differ, this is what the code does now:

| Topic                  | Artifact                                                      | Code now                                                                                 |
| :--------------------- | :------------------------------------------------------------ | :--------------------------------------------------------------------------------------- |
| Pixel words            | Only in `Services` and `Wordmark`                             | Also one word in section titles, through `Lit`                                           |
| Section titles         | `title`, with `display` for a few                             | `display` everywhere, `Contact` included                                                 |
| Space between sections | 256px, or 160px on phones                                     | 160px, or 96px on phones                                                                 |
| Tile gap               | 16px                                                          | 24px, or 12px on phones                                                                  |
| Button corners         | 6px                                                           | 10px, or 8px when small                                                                  |
| Section backgrounds    | Never                                                         | Never, except `.intro::before` on About                                                  |
| `Nav`                  | One list of links. The action hides below 430px               | Sections and pages apart. The action always stays, and the theme key moves into the menu |
| `Orbit`                | No list of projects, and nothing in place of a missing button | A list of names below the ring, and a `note` for offline projects                        |
| Logo                   | "No logo file yet", plus a drawn `Mark` component             | An image, `logo.webp`. No `Mark`                                                         |
| Pages                  | Home only                                                     | Home, About and the blog, with shared chrome in the layout                               |
| Light theme words      | The lights                                                    | Deeper `--cell-*` colors                                                                 |
| New components         |                                                               | `Lit`, `Portrait`, `Timeline`, `Posts`, `CodeBlock`, `MindMap`, `Flow`                   |
| Not in the code        | `Box`, `Shipped`, `Showcase`, `Wordmark`, `Mark`              | Not brought over. Their unused styles are gone too                                       |
