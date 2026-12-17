import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { notFound } from "next/navigation"

import { bitmap, outline } from "@workspace/ui/lib/cells"
import { grain, NEXT, times, type Tone } from "@workspace/ui/lib/paint"

import { getPost, getPosts } from "@/lib/posts"

export const alt = "The title of the post, above a row of lit squares"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

// the dark theme from tokens.css, which an image can't read
const GROUND = "#0a0b0b"
const LINE = "#242928"
const INK = "#edf1ef"
const MUTED = "#98a29e"
const LIGHTS: Record<Tone, string> = {
  green: "#3dfc9b",
  yellow: "#f0f060",
  orange: "#ff9248",
  purple: "#a873ff",
}

const PITCH = 30
const COLUMNS = size.width / PITCH
const ROWS = 4

const asset = (file: string) => readFile(path.join(process.cwd(), "app", file))

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { post } = (await getPost((await params).slug)) ?? notFound()
  const { title, lit, tone, tag } = post
  const [font, icon] = await Promise.all([
    asset("fonts/Geist-SemiBold.ttf"),
    asset("icon.png"),
  ])
  const words = (lit ? title.slice(0, -lit.length) : title).trim().split(" ")
  const em = title.length > 44 ? 72 : 92
  const word = lit && bitmap(lit)
  const light = `linear-gradient(90deg, ${LIGHTS[tone]}, ${LIGHTS[NEXT[tone]]})`

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: 72,
        background: GROUND,
        color: INK,
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${icon.toString("base64")}`}
          alt=""
          width={60}
          height={60}
          style={{ marginRight: 18 }}
        />
        heycamps
        <span style={{ marginLeft: "auto", color: MUTED }}>{tag}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: em * 0.24,
          marginTop: 56,
          fontSize: em,
          lineHeight: 1.1,
          letterSpacing: "-0.04em",
        }}
      >
        {words.map((it, i) => (
          <span key={i}>{it}</span>
        ))}
        {word && (
          <svg
            width={word.w * em * 0.107}
            height={9 * em * 0.107}
            viewBox={`0 0 ${word.w} 9`}
            style={{ marginTop: em * 0.15 }}
          >
            <defs>
              <linearGradient id="lit">
                <stop offset="0" stopColor={LIGHTS[tone]} />
                <stop offset="1" stopColor={LIGHTS[NEXT[tone]]} />
              </linearGradient>
            </defs>
            <path d={outline(word)} fill="url(#lit)" />
          </svg>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          display: "flex",
          flexWrap: "wrap",
          width: size.width,
          height: ROWS * PITCH,
          backgroundImage: light,
        }}
      >
        {times(COLUMNS * ROWS, (i) => {
          const row = Math.floor(i / COLUMNS)
          const on = grain(i % COLUMNS, row) * (row + 1) > 1.1
          return (
            <div
              key={i}
              style={{
                width: PITCH,
                height: PITCH,
                border: `3px solid ${GROUND}`,
                background: on ? "transparent" : LINE,
              }}
            />
          )
        })}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 600 }] }
  )
}
