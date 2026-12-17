import type { CaseItem } from "@workspace/ui/heycamps/cases"
import type { Tone } from "@workspace/ui/lib/paint"

export const TAGS = ["Tech", "Dev Stories", "Projects"] as const

export type Tag = (typeof TAGS)[number]

export type Post = {
  slug: string
  title: string
  /** The last word of the title, written in cells: a to z only. */
  lit?: string
  tag: Tag
  date: string
  text: string
  tone: Tone
  image?: { src: string; alt: string }
  project?: {
    client: string
    scene?: CaseItem["scene"]
    facts: [string, string][]
    href?: string
    action?: string
  }
}

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")

export function tagSlug(tag: Tag) {
  return tag.toLowerCase().replace(" ", "-")
}

export function tagHref(tag: Tag) {
  return `/blog/tag/${tagSlug(tag)}`
}

// read from the text, so no timezone can move the day
export function formatDate(date: string, style: "day" | "month") {
  const [year, month, day] = date.split("-").map(Number)
  const short = `${MONTHS[month! - 1]} ${year}`
  return style === "day" ? `${day} ${short}` : short
}
