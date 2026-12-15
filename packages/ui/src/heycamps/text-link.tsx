import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { Arrow } from "@workspace/ui/heycamps/button"

function TextLink({
  arrow,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & { arrow?: boolean }) {
  return (
    <a className={cn("hc-link", className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </a>
  )
}

export { TextLink }
