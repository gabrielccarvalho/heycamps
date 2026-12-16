import * as React from "react"

import { TONES } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

export type TimelineEntry = {
  company: string
  /** A square picture, at least 96px wide. */
  logo: string
  role: string
  /** The year it began, beside the rail. Hidden on phones, so `period` has to name it too. */
  year: string
  /** Shown as written, e.g. "Nov 2024 – now". */
  period: string
  place: string
  /** The one thing to remember about this role. */
  highlight: string
  notes?: string[]
}

// One rail of squares from now into the past, lit as far as the reader has come, with a stop for every role.
function Timeline({
  title,
  items,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Stands at the top of the rail, in line with the roles. */
  title: React.ReactNode
  items: TimelineEntry[]
}) {
  return (
    <div className={cn("hc-line", className)} {...props}>
      <h2 className="hc-line__title display hc-arrive">{title}</h2>
      <ol>
        {items.map((it, i) => (
          <li key={it.company + it.period} data-tone={TONES[Math.min(i, 3)]}>
            <div className="hc-line__when">
              <p className="heading">{it.year}</p>
              <p className="small">{it.period}</p>
            </div>
            <div className="hc-line__what">
              <div className="hc-line__head">
                <img src={it.logo} alt="" width={48} height={48} />
                <div>
                  <h3 className="heading">{it.company}</h3>
                  <p className="hc-line__role body">{it.role}</p>
                  <p className="small">{it.place}</p>
                </div>
              </div>
              <p className="hc-line__high lead">{it.highlight}</p>
              {it.notes && (
                <ul className="body">
                  {it.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export { Timeline }
