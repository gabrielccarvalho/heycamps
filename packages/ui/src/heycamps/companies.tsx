import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

export type CompanyLogo = {
  name: string
  /** The viewBox, trimmed to the artwork. */
  box: string
  /** Drawn height in px, set by eye so every logo looks the same size. */
  height: number
  /** Width divided by height of the trimmed artwork. */
  ratio: number
  /** SVG shapes with no fill or style of their own. */
  art: string
}

// Each set repeats the logos so it is wider than the widest screen, and is drawn twice so the loop has no seam.
const REPEAT = 3

// Logos in one color, drifting past slowly.
function Companies({
  items,
  label = "Companies I have worked with",
  className,
  ...props
}: React.ComponentProps<"section"> & { items: CompanyLogo[]; label?: string }) {
  const id = React.useId().replace(/:/g, "")

  function row(copy: boolean) {
    return (
      <ul className="hc-co__set" aria-hidden={copy || undefined}>
        {Array.from({ length: REPEAT }, (_, r) =>
          items.map((it, i) => {
            const echo = copy || r > 0
            return (
              <li
                key={`${r}${it.name}`}
                className={r > 0 ? "hc-co__echo" : undefined}
                aria-hidden={(!copy && r > 0) || undefined}
              >
                <svg
                  viewBox={it.box}
                  height={it.height}
                  width={Math.round(it.height * it.ratio)}
                  fill="currentColor"
                  role={echo ? undefined : "img"}
                  aria-label={echo ? undefined : it.name}
                >
                  <use href={`#${id}${i}`} />
                </svg>
              </li>
            )
          })
        )}
      </ul>
    )
  }

  return (
    <section className={cn("hc-co", className)} {...props}>
      <svg className="hc-co__defs" width={0} height={0} aria-hidden>
        {items.map((it, i) => (
          <g
            key={it.name}
            id={`${id}${i}`}
            dangerouslySetInnerHTML={{ __html: it.art }}
          />
        ))}
      </svg>
      <p className="hc-co__label label">{label}</p>
      <div className="hc-co__view">
        <div className="hc-co__belt">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}

export { Companies }
