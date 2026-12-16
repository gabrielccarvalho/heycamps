import * as React from "react"

import { bitmap } from "@workspace/ui/lib/cells"
import { NEXT, type Tone } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

// One square, 0.82 of its place wide, as Services draws them.
const CELL =
  "h.46a.18.18 0 0 1 .18.18v.46a.18.18 0 0 1-.18.18h-.46a.18.18 0 0 1-.18-.18v-.46a.18.18 0 0 1 .18-.18z"

// A word inside a title, written in cells that light up as it comes into view.
function Lit({
  children,
  tone = "green",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** Letters a to z, spaces and periods. */
  children: string
  tone?: Tone
}) {
  const id = React.useId()
  const { rows, w } = bitmap(children)
  const d = rows
    .flatMap((row, y) =>
      [...row].map((c, x) =>
        c === "#" ? `M${(x + 0.18).toFixed(2)} ${y}${CELL}` : ""
      )
    )
    .join("")

  return (
    <span className={cn("hc-lit", className)} {...props}>
      <span className="hc-services__sr">{children}</span>
      <svg
        viewBox={`0 0 ${w} 9`}
        style={{ "--hc-cols": w } as React.CSSProperties}
        aria-hidden
      >
        <linearGradient id={id}>
          <stop stopColor={`var(--cell-${tone})`} />
          <stop offset={1} stopColor={`var(--cell-${NEXT[tone]})`} />
        </linearGradient>
        <path className="hc-lit__off" d={d} />
        <path className="hc-lit__on" d={d} fill={`url(#${id})`} />
      </svg>
    </span>
  )
}

export { Lit }
