import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  redirects: async () => [
    { source: "/work/:slug", destination: "/blog/:slug", permanent: true },
  ],
}

// Turbopack takes plugins by name only
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-pretty-code",
        {
          theme: { dark: "github-dark-default", light: "github-light-default" },
          keepBackground: false,
          defaultLang: { block: "plaintext" },
        },
      ],
    ],
  },
})

export default withMDX(nextConfig)
