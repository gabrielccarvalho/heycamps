"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// Real code, with a button that copies it.
function CodeBlock({ className, ...props }: React.ComponentProps<"pre">) {
  const ref = React.useRef<HTMLPreElement>(null)
  const timer = React.useRef(0)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  function copy() {
    const el = ref.current!
    // the highlighter keeps empty lines open with a space
    const code = el.textContent.replace(/^ $/gm, "").trimEnd()
    navigator.clipboard.writeText(code).then(
      () => {
        setCopied(true)
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setCopied(false), 2400)
      },
      () => window.getSelection()?.selectAllChildren(el)
    )
  }

  return (
    <div className={cn("hc-code", className)}>
      <pre ref={ref} {...props} />
      <button className="small" type="button" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="hc-services__sr" role="status">
        {copied ? "Code copied" : ""}
      </span>
    </div>
  )
}

export { CodeBlock }
