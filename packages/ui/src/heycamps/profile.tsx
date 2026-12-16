import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

export type ProfileFact = { value: string; label: string }

// A portrait beside a greeting, a short story and a few numbers that back it up.
function Profile({
  photo,
  title,
  lead,
  facts,
  className,
  ...props
}: React.ComponentProps<"section"> & {
  photo: React.ReactNode
  title: React.ReactNode
  lead: React.ReactNode
  facts: ProfileFact[]
}) {
  return (
    <section className={cn("hc-profile", className)} {...props}>
      <div className="hc-profile__photo">{photo}</div>
      <div className="hc-profile__text">
        <h1 className="display">{title}</h1>
        <p className="lead">{lead}</p>
        <dl className="hc-profile__facts">
          {facts.map((f) => (
            <div key={f.value} className="hc-arrive">
              <dt className="title">{f.value}</dt>
              <dd className="small">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export { Profile }
