import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

export type PostItem = {
  title: string
  text: string
  href: string
  tag: string
  date: string
  /** A picture or a scene. Without one, the card is only words. */
  media?: React.ReactNode
}

function Posts({
  items,
  className,
  ...props
}: React.ComponentProps<"ul"> & { items: PostItem[] }) {
  return (
    <ul className={cn("hc-posts", className)} {...props}>
      {items.map((it) => (
        <li key={it.href}>
          {it.media && <div className="hc-posts__media">{it.media}</div>}
          <p className="small">
            {it.tag} · {it.date}
          </p>
          <h2 className="heading">
            <a href={it.href}>{it.title}</a>
          </h2>
          <p className="body">{it.text}</p>
        </li>
      ))}
    </ul>
  )
}

function PostFilter({
  items,
  current,
  onPick,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  items: string[]
  current: string
  onPick?: (item: string) => void
}) {
  return (
    <div
      className={cn("hc-filter body", className)}
      role="group"
      aria-label="Filter posts"
      {...props}
    >
      {items.map((it) => (
        <button
          key={it}
          type="button"
          aria-pressed={it === current}
          onClick={() => onPick?.(it)}
        >
          {it}
        </button>
      ))}
    </div>
  )
}

export { PostFilter, Posts }
