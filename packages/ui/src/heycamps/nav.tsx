"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/heycamps/button"

type Theme = "dark" | "light"

function subscribe(change: () => void) {
  const mo = new MutationObserver(change)
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  })
  return () => mo.disconnect()
}

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark"
}

// Reads and sets data-theme on the page's root element.
function ThemeKey({ onChange }: { onChange?: (theme: Theme) => void }) {
  const theme = React.useSyncExternalStore(subscribe, readTheme, () => "dark")
  const next = theme === "dark" ? "light" : "dark"
  return (
    <button
      type="button"
      className="hc-key hc-key--secondary hc-key--small hc-key--icon"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.setAttribute("data-theme", next)
        onChange?.(next)
      }}
    >
      <svg
        viewBox="0 0 16 16"
        width={16}
        height={16}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        aria-hidden
      >
        {theme === "dark" ? (
          <path
            d="M13.5 9.6A5.8 5.8 0 016.4 2.5a5.8 5.8 0 107.1 7.1z"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <circle cx={8} cy={8} r={2.9} />
            <path d="M8 1.2v1.4M8 13.4v1.4M1.2 8h1.4M13.4 8h1.4M3.2 3.2l1 1M11.8 11.8l1 1M12.8 3.2l-1 1M4.2 11.8l-1 1" />
          </>
        )}
      </svg>
    </button>
  )
}

export type NavLink = { label: string; href: string; current?: boolean }

// The bar at the top of every page: the name, a few links, the theme key and one action.
function Nav({
  name = "heycamps",
  mark,
  home = "/",
  links,
  pages = [],
  action,
  onThemeChange,
  className,
  ...props
}: React.ComponentProps<"header"> & {
  name?: string
  /** Shown before the name. */
  mark?: React.ReactNode
  home?: string
  links: NavLink[]
  /** Separate pages, set apart from the links after a divider. */
  pages?: NavLink[]
  action?: { label: string; href: string }
  /** Called with the new theme after the theme key is pressed. */
  onThemeChange?: (theme: Theme) => void
}) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (!open) return
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        root.current?.querySelector<HTMLElement>(".hc-nav__menu")?.focus()
      }
    }
    function away(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", key)
    document.addEventListener("pointerdown", away)
    return () => {
      document.removeEventListener("keydown", key)
      document.removeEventListener("pointerdown", away)
    }
  }, [open])

  const item = (l: NavLink, here: "page" | "location") => (
    <li key={l.href + l.label}>
      <a
        href={l.href}
        aria-current={l.current ? here : undefined}
        onClick={() => setOpen(false)}
      >
        {l.label}
      </a>
    </li>
  )
  const list = (
    <>
      {links.map((l) => item(l, "location"))}
      {pages.length > 0 && <li className="hc-nav__gap" aria-hidden />}
      {pages.map((l) => item(l, "page"))}
    </>
  )

  return (
    <header ref={root} className={cn("hc-nav", className)} {...props}>
      <a className="hc-nav__name" href={home}>
        {mark}
        {name}
      </a>
      <nav className="hc-nav__links" aria-label="Main">
        <ul className="small">{list}</ul>
      </nav>
      <div className="hc-nav__tools">
        <ThemeKey onChange={onThemeChange} />
        {action && (
          <Button size="small" href={action.href} className="hc-nav__action">
            {action.label}
          </Button>
        )}
        <button
          type="button"
          className="hc-nav__menu hc-key hc-key--secondary hc-key--small hc-key--icon"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg
            viewBox="0 0 16 16"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            aria-hidden
          >
            <path
              d={
                open ? "M3.5 3.5l9 9M12.5 3.5l-9 9" : "M2.5 5.5h11M2.5 10.5h11"
              }
            />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="hc-nav__sheet" aria-label="Main">
          <ul className="heading">{list}</ul>
          <div className="hc-nav__theme small">
            Theme
            <ThemeKey onChange={onThemeChange} />
          </div>
        </nav>
      )}
    </header>
  )
}

export { Nav }
