import path from "node:path"
import type { ComponentProps } from "react"
import { imageSizeFromFile } from "image-size/fromFile"
import type { MDXComponents } from "mdx/types"
import Image from "next/image"

import { CodeBlock } from "@workspace/ui/heycamps/code-block"
import { TextLink } from "@workspace/ui/heycamps/text-link"

// a heading links to itself, so a section can be shared; the hidden one above the footnotes has no need
function heading(Tag: "h2" | "h3") {
  return function Heading({ id, children, ...props }: ComponentProps<"h2">) {
    return (
      <Tag id={id} {...props}>
        {id && !props.className ? <a href={`#${id}`}>{children}</a> : children}
      </Tag>
    )
  }
}

async function Picture({ src, alt = "" }: ComponentProps<"img">) {
  if (typeof src !== "string" || !src.startsWith("/")) {
    throw new Error(`${src}: a post's image must be in public, starting with /`)
  }
  const { width, height } = await imageSizeFromFile(
    path.join(process.cwd(), "public", src)
  )
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 760px) 100vw, 42rem"
    />
  )
}

const components: MDXComponents = {
  h2: heading("h2"),
  h3: heading("h3"),
  a: ({ href = "", ...props }) => (
    <TextLink
      href={href}
      {...(/^https?:/.test(href) && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      {...props}
    />
  ),
  img: Picture,
  pre: CodeBlock,
  table: (props) => (
    <div className="wide" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
}

export function useMDXComponents(): MDXComponents {
  return components
}
