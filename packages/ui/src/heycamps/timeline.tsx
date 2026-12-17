import * as React from "react"

import { TONES } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

export type TimelineEntry = {
  company: string
  /** A square picture, at least 96px wide. */
  logo: string
  role: string
  /** Shown as written, e.g. "Nov 2024 – now". */
  period: string
  /** Held during the role before it, so it stands beside that role instead of below. */
  alongside?: boolean
  place: string
  /** The one thing to remember about this role. */
  highlight: string
  notes?: string[]
  /** A company of the same group the role moved to, shown inside the entry. */
  within?: { company: string; logo: string; period: string; text: string }
}

// One rail of squares from now into the past, lit as far as the reader has come, with the roles on alternating sides of it.
function Timeline({
  title,
  items,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Stands over the top of the rail. */
  title: React.ReactNode
  items: TimelineEntry[]
}) {
  const rows = items.map(
    (_, i) => items.slice(0, i + 1).filter((it) => !it.alongside).length
  )
  return (
    <div className={cn("hc-line", className)} {...props}>
      <h2 className="hc-line__title display hc-arrive">{title}</h2>
      <ol>
        {items.map((it, i) => (
          <li
            key={it.company + it.period}
            data-tone={TONES[Math.min(i, 3)]}
            data-alongside={it.alongside}
            style={{ "--row": rows[i] } as React.CSSProperties}
          >
            <p className="hc-line__when small">{it.period}</p>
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
            {it.within && (
              <div className="hc-line__within">
                <div className="hc-line__head">
                  <img src={it.within.logo} alt="" width={40} height={40} />
                  <div>
                    <h4 className="body">{it.within.company}</h4>
                    <p className="small">{it.within.period}</p>
                  </div>
                </div>
                <p className="body">{it.within.text}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export { Timeline }
