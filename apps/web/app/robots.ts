import type { MetadataRoute } from "next"

import { URL } from "@/lib/content"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${URL}/sitemap.xml`,
  }
}
