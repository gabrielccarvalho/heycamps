"use client"

import * as React from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

import { Nav } from "@workspace/ui/heycamps/nav"

import { SECTIONS } from "@/lib/content"

export function SiteNav() {
  const [here, setHere] = React.useState("")
  const { setTheme } = useTheme()

  React.useEffect(() => {
    const io = new IntersectionObserver(
      (list) => {
        list.forEach((e) => {
          setHere((now) =>
            e.isIntersecting ? e.target.id : now === e.target.id ? "" : now
          )
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    ;["top", ...SECTIONS.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <div className="top">
      <div className="w">
        <Nav
          home="#top"
          mark={
            <Image
              src="/img/logo.webp"
              alt=""
              width={66}
              height={48}
              priority
            />
          }
          onThemeChange={setTheme}
          action={{ label: "Get in touch", href: "#contact" }}
          links={SECTIONS.map((s) => ({
            label: s.label,
            href: `#${s.id}`,
            current: here === s.id,
          }))}
        />
      </div>
    </div>
  )
}
