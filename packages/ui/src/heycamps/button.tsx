import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" />
    </svg>
  )
}

type ButtonProps = {
  /** One primary per view. */
  variant?: "primary" | "secondary"
  size?: "regular" | "small"
  /** For buttons that take the person somewhere. */
  arrow?: boolean
  href?: string
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  target?: string
  rel?: string
} & Omit<React.HTMLAttributes<HTMLElement>, "type">

// A key you press: it has a side, goes down under the pointer, and light escapes from underneath while held.
function Button({
  variant = "primary",
  size = "regular",
  arrow,
  href,
  disabled,
  type,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "hc-key small",
    `hc-key--${variant}`,
    size === "small" && "hc-key--small",
    className
  )
  if (href && !disabled) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
        {arrow && <Arrow />}
      </a>
    )
  }
  return (
    <button
      type={type ?? "button"}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  )
}

export { Arrow, Button }
