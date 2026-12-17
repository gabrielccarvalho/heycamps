import { existsSync } from "node:fs"
import { readdir } from "node:fs/promises"
import path from "node:path"
import type { MDXContent } from "mdx/types"

import type { CaseItem } from "@workspace/ui/heycamps/cases"
import { TONES } from "@workspace/ui/lib/paint"

import { TAGS, type Post } from "@/lib/tags"

export * from "@/lib/tags"

const FIELDS = {
  post: "title lit tag date text tone image project".split(" "),
  image: "src alt".split(" "),
  project: "client scene facts href action".split(" "),
}
const SCENES: Record<CaseItem["scene"], true> = {
  made: true,
  twins: true,
  ping: true,
}

const filled = (it: unknown) => typeof it === "string" && it.trim() !== ""

function isDay(date: unknown) {
  if (typeof date !== "string" || !/^\d{4}-\d\d-\d\d$/.test(date)) return false
  const day = new Date(date)
  return !isNaN(+day) && day.toISOString().startsWith(date)
}

function check(slug: string, post: Partial<Post> | undefined): Post {
  function need(ok: unknown, field: string, what: string) {
    if (!ok) throw new Error(`content/blog/${slug}.mdx: ${field} ${what}`)
  }
  function known(it: object, name: keyof typeof FIELDS) {
    const extra = Object.keys(it).find((key) => !FIELDS[name].includes(key))
    need(!extra, `${name}.${extra}`, "is not a field")
  }
  need(/^[a-z0-9-]+$/.test(slug), "file name", "must be a to z, 0 to 9 and -")
  need(post, "post", "is not exported")
  const it = post as Post
  known(it, "post")
  need(filled(it.title), "title", "is missing")
  need(TAGS.includes(it.tag), "tag", `must be one of ${TAGS.join(", ")}`)
  need(isDay(it.date), "date", "must be a real day, as YYYY-MM-DD")
  need(filled(it.text), "text", "is missing")
  need(
    it.tone === undefined || TONES.includes(it.tone),
    "tone",
    `must be one of ${TONES.join(", ")}`
  )
  if (it.lit !== undefined) {
    need(
      /^[a-z]+$/.test(it.lit) && it.title.split(" ").at(-1) === it.lit,
      "lit",
      "must be the last word of the title, in a to z"
    )
  }
  if (it.image) {
    const { src, alt } = it.image
    known(it.image, "image")
    need(
      filled(src) &&
        src.startsWith("/") &&
        existsSync(path.join(process.cwd(), "public", src)),
      "image.src",
      "must be a file in public, starting with /"
    )
    need(typeof alt === "string", "image.alt", "is missing")
  }
  if (it.project) {
    const { client, scene, facts, href, action } = it.project
    known(it.project, "project")
    need(filled(client), "project.client", "is missing")
    need(
      scene === undefined || Object.hasOwn(SCENES, scene),
      "project.scene",
      `must be one of ${Object.keys(SCENES).join(", ")}`
    )
    need(
      Array.isArray(facts) &&
        facts.every(
          (fact) =>
            Array.isArray(fact) && fact.length === 2 && fact.every(filled)
        ),
      "project.facts",
      "must be a list of [name, value]"
    )
    need(!href || filled(action), "project.action", "is missing for the link")
  }
  return { ...it, slug, tone: it.tone ?? "green" }
}

async function slugs() {
  const files = await readdir(path.join(process.cwd(), "content/blog"))
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -4))
}

async function load(slug: string): Promise<{ post: Post; Body: MDXContent }> {
  const file = await import(`@/content/blog/${slug}.mdx`)
  return { post: check(slug, file.post), Body: file.default }
}

export async function getPosts(): Promise<Post[]> {
  const all = await Promise.all((await slugs()).map(load))
  return all
    .map(({ post }) => post)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    )
}

/** The tags in use. With only one there is nothing to choose, so none. */
export async function getTags() {
  const posts = await getPosts()
  const tags = TAGS.filter((tag) => posts.some((post) => post.tag === tag))
  return tags.length > 1 ? tags : []
}

export async function getPost(slug: string) {
  return (await slugs()).includes(slug) ? load(slug) : undefined
}
