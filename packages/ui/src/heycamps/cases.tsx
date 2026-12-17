"use client"

import * as React from "react"

import { columns } from "@workspace/ui/lib/columns"
import {
  grain,
  mix,
  NEXT,
  smooth,
  type Rgb,
  type Tone,
} from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"
import { Stage, type Colors, type Draw } from "@workspace/ui/heycamps/stage"
import { TextLink } from "@workspace/ui/heycamps/text-link"

const HALF = 12

type Cell = {
  z: number
  lit: number
  tone: Rgb
  wall?: { lit: number; tone: Rgb }
}

// A round patch of floor, fading out at its edge. x and y count squares from its middle.
function patch(
  at: (t: number, c: Colors) => (x: number, y: number) => Cell
): Draw {
  return (ctx, w, ht, t, c) => {
    const s = Math.min(w / 470, ht / 330)
    const a = 13.5 * s
    const b = 6.9 * s
    const column = columns(ctx, c, { ox: w / 2, oy: ht * 0.58, a, b })
    const cell = at(t, c)
    for (let y = -HALF; y <= HALF; y++) {
      for (let x = -HALF; x <= HALF; x++) {
        const edge = smooth((HALF + 0.6 - Math.hypot(x, y)) / 4.5)
        if (edge < 0.01) continue
        const { z, lit, tone, wall } = cell(x, y)
        // the bare floor stays quiet under what stands on it
        ctx.globalAlpha = edge * Math.min(1, 0.5 + lit * 2 + z / 60)
        column(x - 0.5, y - 0.5, z * s, lit, tone, wall)
      }
    }
    ctx.globalAlpha = 1
  }
}

const SOFAS = [
  { w: 3, corner: false },
  { w: 5, corner: false },
  { w: 5, corner: true },
  { w: 4, corner: false },
]

// how high a sofa stands on one square: back, arms, then seat
function sofa({ w, corner }: (typeof SOFAS)[number], x: number, y: number) {
  const long = corner && x < -w + 4 ? 5 : 1
  if (Math.abs(x) > w || y < -3 || y > long) return 0
  if (y === -3 || (corner && x === -w)) return 58
  if (Math.abs(x) === w) return 42
  return 25
}

// one order, made in every size and color; the next one is marked out on the floor before it is built
const made = patch((t, c) => {
  const turn = t / 4
  const i = Math.floor(turn)
  const f = smooth((turn - i - 0.72) / 0.28)
  const now = SOFAS[i % SOFAS.length]!
  const next = SOFAS[(i + 1) % SOFAS.length]!
  const plan = smooth((turn - i - 0.45) / 0.15) * (1 - f)
  const hue = i + f
  return (x, y) => {
    const old = sofa(now, x, y)
    const to = sofa(next, x, y)
    const solid = (old ? 1 - f : 0) + (to ? f : 0)
    const seat = Math.max(old, to) === 25
    return {
      z: 4 + old * (1 - f) + to * f,
      lit: Math.max(solid * (seat ? 0.72 : 0.95), to ? plan * 0.5 : 0),
      tone: mix(c.toneA, c.toneB, 0.5 - 0.5 * Math.cos(hue * Math.PI * 0.5)),
    }
  }
})

// one page on a 5 by 5 square: 1 a header, 2 a picture, 3 words, 0 space
const PAGE = ["11111", "00000", "22033", "22000", "22033"]

// two shops behind the theme they share: a change made once shows up on both roofs
const twins = patch((t, c) => {
  const turn = t / 4
  const age = (turn % 1) * 4
  const odd = Math.floor(turn) % 2
  const white = c.dark ? c.ink : c.surface
  function page(u: number, v: number, late: number, tone: Rgb) {
    const kind = PAGE[v]![u]
    const f = smooth((age - late) / 0.35)
    const flash = f * (1 - smooth((age - late - 0.5) / 0.9))
    if (kind === "2") {
      const on = odd ? 1 - f : f
      return { up: 10 * flash, lit: 0.95, tone: mix(tone, white, on) }
    }
    return {
      up: 0,
      lit: kind === "1" ? 0.95 : kind === "3" ? 0.7 : 0.26,
      tone,
    }
  }
  return (x, y) => {
    if (Math.abs(x - 3) <= 2 && Math.abs(y - 3) <= 2) {
      const it = page(x - 1, y - 1, 0.4, mix(c.toneA, c.toneB, 0.5))
      return {
        z: 12 + it.up,
        lit: it.lit,
        tone: it.tone,
        wall: { lit: 0.6, tone: mix(c.toneA, c.toneB, 0.5) },
      }
    }
    const left = x < y
    const tone = left ? c.toneA : c.toneB
    // both shops are the same building, turned to face the theme
    const out = left ? x : y
    const side = left ? y : x
    if (out >= -7 && out <= -3 && Math.abs(side - 4) <= 2) {
      const it = page(left ? x + 7 : x - 2, left ? y - 2 : y + 7, 1.3, tone)
      return {
        z: 56 + it.up,
        lit: it.lit,
        tone: it.tone,
        wall: { lit: 0.7, tone },
      }
    }
    if (out === -2 && Math.abs(side - 4) <= 2) {
      return side === 4
        ? { z: 6, lit: 0.2, tone }
        : { z: 30, lit: 0.95, tone: side % 2 ? white : tone }
    }
    const wire = side === 4 && (out === -1 || out === 0)
    const at = 0.75 + (out === 0 ? 0 : 0.25)
    const spark = Math.exp(-Math.pow((age - at) / 0.22, 2))
    return {
      z: 4 + (wire ? 8 * spark : 0),
      lit: wire ? 0.22 + 0.78 * spark : 0,
      tone,
    }
  }
})

const PINGS = [
  [-8, 0],
  [0, -8],
  [-6, -5],
  [7, -5],
] as const

// a year of squares where one needs you: its light runs to a message, which types and shows a badge
const ping = patch((t, c) => {
  const turn = t / 4.5
  const age = (turn % 1) * 4.5
  const [px, py] = PINGS[Math.floor(turn) % PINGS.length]!
  const on = smooth((age - 0.9) / 0.3) * (1 - smooth((age - 3.7) / 0.7))
  const white = c.dark ? c.ink : c.surface
  const len = Math.hypot(1 - px, 1 - py)
  return (x, y) => {
    const dx = Math.abs(x - 1)
    const dy = Math.abs(y - 1)
    const tail = (y === 4 && (x === -2 || x === -1)) || (y === 5 && x === -2)
    if ((dx <= 5 && dy <= 2 && dx + dy < 7) || tail) {
      if (x === 5 && y === -1) {
        return {
          z: 18 + 34 * on,
          lit: 0.3 + 0.7 * on,
          tone: mix(c.toneB, white, on),
        }
      }
      const dot = y === 1 && (x === -1 || x === 1 || x === 3)
      const typed = dot ? smooth((age - 1.15 - (x + 1) * 0.12) / 0.2) * on : 0
      return {
        z: 18 + 12 * on + 9 * typed,
        lit: Math.max(0.2 + 0.7 * on, typed),
        tone: mix(mix(c.toneA, c.toneB, smooth((x + 4) / 10)), white, typed),
      }
    }
    const spot = x === px && y === py
    const here = spot ? smooth(age / 0.2) * (1 - smooth((age - 2.6) / 0.8)) : 0
    const along = ((x - px) * (1 - px) + (y - py) * (1 - py)) / len
    const off = Math.abs((x - px) * (1 - py) - (y - py) * (1 - px)) / len
    const gap = along - (age - 0.3) * 13
    const run = off < 0.75 && along > 0 ? Math.exp((-gap * gap) / 5) : 0
    const level = Math.floor(grain(x + 20, y + 40) * 5)
    return {
      z: 4 + level + 34 * here + 10 * run,
      lit: Math.max(here, run * 0.9, level > 1 ? (level - 1) * 0.06 : 0),
      tone: c.toneA,
    }
  }
})

const SCENES = { made, twins, ping }

export type CaseItem = {
  title: string
  /** Who it was for. */
  client: string
  text: string
  href: string
  scene: keyof typeof SCENES
  tone: Tone
}

function Scene({
  name,
  tone,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { name: CaseItem["scene"]; tone: Tone }) {
  return (
    <div
      className={cn("hc-scene", className)}
      style={
        {
          "--hc-tone": `var(--glow-${tone})`,
          "--hc-tone-2": `var(--glow-${NEXT[tone]})`,
          ...style,
        } as React.CSSProperties
      }
      aria-hidden
      {...props}
    >
      <Stage draw={SCENES[name]} />
    </div>
  )
}

// One row per story, words beside a patch of floor that tells it, changing sides on the way down.
function Cases({
  items,
  action = "Read the story",
  className,
  ...props
}: React.ComponentProps<"ul"> & { items: CaseItem[]; action?: string }) {
  return (
    <ul className={cn("hc-cases", className)} {...props}>
      {items.map((it) => (
        <li key={it.href}>
          <Scene className="hc-cases__scene" name={it.scene} tone={it.tone} />
          <div className="hc-cases__say">
            <h3 className="title">{it.title}</h3>
            <p className="small">{it.client}</p>
            <p className="body">{it.text}</p>
            <TextLink
              className="body"
              href={it.href}
              aria-label={`${action}: ${it.title}`}
              arrow
            >
              {action}
            </TextLink>
          </div>
        </li>
      ))}
    </ul>
  )
}

export { Cases, Scene }
