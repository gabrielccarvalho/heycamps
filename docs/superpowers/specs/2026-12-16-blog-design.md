# Blog

Status: waiting for approval

## Why

Gabe wants a dedicated space on the site to write. Adding a post should take one file, and projects should live in the same place as everything else.

## Decided by Gabe

- A landing page with a grid of posts, filtered by Tech, Dev Stories and Projects.
- Every post has the same header, then an optional image, then free-form MDX.
- The three `/work` pages become posts under Projects.
- Posts are MDX files in a content folder, drawn by one shared page.

## Approaches

- **A. A content folder and one shared page (picked).** One file per post, and the header can't drift. Post details sit in an `export`, because Next's MDX doesn't read `---` blocks without plugins.
- **B. One route per post.** Less setup, but each post wires its own header, metadata and grid entry.
- **C. A hosted CMS.** Writing from anywhere, at the cost of an outside service and harder custom components.

## Design

Everything below is a proposal unless it is listed above.

### A post

`apps/web/content/blog/<slug>.mdx`. The file name is the address: `/blog/<slug>`.

| Field     | Needed | Notes                                                                  |
| :-------- | :----- | :--------------------------------------------------------------------- |
| `title`   | yes    | Plain text                                                             |
| `lit`     | no     | The last word of the title, drawn in cells. `a` to `z` only            |
| `tag`     | yes    | One of `Tech`, `Dev Stories`, `Projects`                               |
| `date`    | yes    | `YYYY-MM-DD`. Newest first in the grid                                 |
| `text`    | yes    | One sentence for the header, the card and search results               |
| `tone`    | no     | The light used by the pixel word and scene. Green if left out          |
| `image`   | no     | `{ src, alt }`, WebP, 1600 × 1000                                      |
| `project` | no     | `client`, `scene`, `facts`, `href`, `action`, as case studies have now |

A missing or wrong field stops the build with a message naming the file and field.

### `/blog`

```text
Title
Lead
All   Tech   Dev Stories   Projects

[ image or scene ] [ image or scene ] [ text only       ]
Projects · Dec 2026 Projects · Dec 2026 Tech · Jan 2027
Title               Title               Title
One sentence        One sentence        One sentence
```

- Three columns, then two, then one on phones. The whole card is the link.
- A card shows the post's image, or else its project scene, or else only words.
- The filter changes the grid in place and is kept in the address: `/blog?tag=dev-stories`.
- A tag appears in the filter once it has a post, and the filter row appears once two tags do. Only Projects has posts at launch, so the row stays hidden until the first Tech or Dev Stories post.

### `/blog/<slug>`

```text
Projects · 16 Dec 2026
Title with one lit word
Lead
Facts, projects only

[ optional image ]

MDX

[ Visit OctoBot ]  [ More posts ]
```

- Body text is one readable column, with styles for headings, lists, links, quotes, tables, images and code. Code is colored at build time.
- Project text moves over word for word, but its headings sit above the text instead of beside it.

### The rest of the site

- "Blog" joins About in the nav, and is marked as current on posts too.
- `/work/<slug>` redirects permanently to `/blog/<slug>`.
- "A closer look" on the homepage looks the same and links to the new addresses. `content.ts` names its three posts and their order, so new projects don't change it.
- The sitemap, search metadata and background light cover the new pages.
- All three projects are dated 16 Dec 2026, the day their pages were added.
- `docs/design-system.md` describes the new page, card, filter and text styles, gains a "Write a post" recipe, and no longer says every project needs its own scene.

## Not included

Comments, search, RSS, drafts, pagination, author pages, and posts for nimbus or Adviso. No placeholder posts are published.

## Would make it a failure

- Adding a post takes edits in more than one file, besides its images.
- The blog looks like a template beside the rest of the site.
- Old `/work` links break, or project text changes in the move.

## Left to the builder

Component names, how the content folder is read, MDX plugins that work with Turbopack, exact spacing and breakpoints within the design system, and the landing page title and lead.

## Done when

- Typecheck, lint and build pass.
- Filters, redirects and both pages work at 320, 390, 760 and 1440px, in both themes, by keyboard and with reduced motion. Temporary posts cover the filters, the image and the text-only card, then are removed.
