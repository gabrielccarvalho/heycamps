import * as React from "react"

import type { Tone } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

export type PostItem = {
  title: string
  text: string
  href: string
  tag: string
  date: string
  /** Lights the tile. */
  tone: Tone
  /** A picture or a scene. Without one, the card is only words. */
  media?: React.ReactNode
}

function PostTag({
  tag,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & { tag: string }) {
  return (
    <p className={cn("hc-tag small", className)} {...props}>
      <span>{tag}</span>
      {children}
    </p>
  )
}

function Posts({
  items,
  className,
  ...props
}: React.ComponentProps<"ul"> & { items: PostItem[] }) {
  return (
    <ul className={cn("hc-posts", className)} {...props}>
      {items.map((it) => (
        <li key={it.href} className="hc-tile" data-tone={it.tone}>
          {it.media && <div className="hc-posts__media">{it.media}</div>}
          <div className="hc-posts__say">
            <PostTag tag={it.tag}>{it.date}</PostTag>
            <h2 className="heading">
              <a href={it.href}>{it.title}</a>
            </h2>
            <p className="body">{it.text}</p>
          </div>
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

export { PostFilter, Posts, PostTag }
