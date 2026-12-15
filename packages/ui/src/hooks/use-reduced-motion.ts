import * as React from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(change: () => void) {
  const list = matchMedia(QUERY)
  list.addEventListener("change", change)
  return () => list.removeEventListener("change", change)
}

export function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribe,
    () => matchMedia(QUERY).matches,
    () => false
  )
}
