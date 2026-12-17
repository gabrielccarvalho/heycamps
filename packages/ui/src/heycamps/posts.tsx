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
  href,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & {
  tag: string
  /** Where the other posts with this tag are. */
  href?: string
}) {
  return (
    <p className={cn("hc-tag small", className)} {...props}>
      {href ? <a href={href}>{tag}</a> : <span>{tag}</span>}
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
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  items: { label: string; href: string; current: boolean }[]
}) {
  return (
    <nav
      className={cn("hc-filter body", className)}
      aria-label="Posts by tag"
      {...props}
    >
      {items.map((it) => (
        <a
          key={it.href}
          href={it.href}
          aria-current={it.current ? "page" : undefined}
        >
          {it.label}
        </a>
      ))}
    </nav>
  )
}

export { PostFilter, Posts, PostTag }
