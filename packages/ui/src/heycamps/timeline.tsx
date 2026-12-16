import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

export type TimelineEntry = {
  company: string
  role: string
  /** Shown as written, e.g. "Nov 2024 – now". */
  period: string
  place: string
  notes: string[]
}

// Roles down a thin rail, newest first, each with a few lines on what got done.
function Timeline({
  items,
  className,
  ...props
}: React.ComponentProps<"ol"> & { items: TimelineEntry[] }) {
  return (
    <ol className={cn("hc-line", className)} {...props}>
      {items.map((it) => (
        <li key={it.company + it.period} className="hc-arrive">
          <div className="hc-line__head">
            <h3 className="heading">{it.company}</h3>
            <p className="small">
              {it.role} · {it.period}
            </p>
            <p className="caption">{it.place}</p>
          </div>
          <ul className="body">
            {it.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

export { Timeline }
