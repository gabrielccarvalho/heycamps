import type { MetadataRoute } from "next"

import { CASES, PAGES, URL } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    URL,
    ...PAGES.map((p) => URL + p.href),
    ...CASES.map((it) => `${URL}/work/${it.slug}`),
  ].map((url) => ({ url }))
}
