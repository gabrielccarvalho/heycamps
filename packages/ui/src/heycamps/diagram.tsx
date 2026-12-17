import * as React from "react"

import type { Tone } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"

type DiagramProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** What the picture shows, in one line above it. */
  caption: string
  tone?: Tone
}

function Diagram({
  caption,
  tone = "green",
  className,
  children,
  ...props
}: DiagramProps & { children: React.ReactNode }) {
  return (
    <figure className={cn("hc-diagram", className)} {...props}>
      <figcaption>{caption}</figcaption>
      <div className="hc-tile" data-tone={tone}>
        {children}
      </div>
    </figure>
  )
}

// One idea and what it breaks into. The branches sit beside it, or below it when there is no room.
function MindMap({
  root,
  branches,
  ...props
}: DiagramProps & {
  root: string
  branches: { title: string; items: string[] }[]
}) {
  return (
    <Diagram {...props}>
      <div className="hc-map">
        <p className="hc-map__root">{root}</p>
        <ul className="hc-map__branches">
          {branches.map((it) => (
            <li key={it.title}>
              <p className="hc-map__title">{it.title}</p>
              <ul className="hc-map__items">
                {it.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Diagram>
  )
}

type FlowStep = { title: string; text: string }

// What happens in order, then the ways it can end.
function Flow({
  steps,
  ends,
  ...props
}: DiagramProps & { steps: FlowStep[]; ends?: FlowStep[] }) {
  return (
    <Diagram {...props}>
      <div className="hc-flow">
        <ol className="hc-flow__steps">
          {steps.map((it) => (
            <li key={it.title}>
              <p className="hc-flow__title">{it.title}</p>
              <p className="hc-flow__text">{it.text}</p>
            </li>
          ))}
        </ol>
        {ends && (
          <ul
            className="hc-flow__ends"
            style={{ "--n": ends.length } as React.CSSProperties}
          >
            {ends.map((it) => (
              <li key={it.title}>
                <p className="hc-flow__title">{it.title}</p>
                <p className="hc-flow__text">{it.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Diagram>
  )
}

export { Flow, MindMap }
