"use client"

import * as React from "react"

import { bitmap } from "@workspace/ui/lib/cells"
import {
  blend,
  css,
  grain,
  mix,
  NEXT,
  rgb,
  smooth,
  stillMotion,
  times,
  TONES,
  type Rgb,
  type Tone,
} from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"
import { Stage, type Draw } from "@workspace/ui/heycamps/stage"

const BASE = 7 // rows above the baseline
const HOLD = 1700
const TURN = 1300
const FIELD = 0.1 // the faint grid everywhere, brighter near the word

type Word = { word: string; tone: Tone }

// Draws one word at a time on the anchor's left edge and baseline, over a faint grid that brightens around it.
function write(
  canvas: HTMLCanvasElement,
  anchor: HTMLElement,
  words: Word[],
  onTurn: (i: number) => void
) {
  const ctx = canvas.getContext("2d")!
  const maps = words.map((w) => bitmap(w.word))
  const most = Math.max(...maps.map((m) => m.w))
  const still = stillMotion()
  let auto = !still && maps.length > 1
  let pitch = 8
  let cell = 6
  let cols = 0
  let rows = 0
  let ox = 0
  let oy = 0
  let col = 0
  let foot = 0
  let dpr = 1
  let base: Rgb | null = null
  let pairs: Rgb[][] = []
  let from = 0
  let to = 0
  let start = -1e6
  let put = ""
  let since = performance.now()
  let raf = 0
  let last = 0
  let seen = false

  function colors() {
    const style = getComputedStyle(canvas)
    base = rgb(ctx, style.getPropertyValue("--line"))
    pairs = words.map((w) =>
      [w.tone, NEXT[w.tone]].map((n) =>
        rgb(ctx, style.getPropertyValue("--glow-" + n))
      )
    )
  }
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const ht = canvas.clientHeight
    const c = canvas.getBoundingClientRect()
    const a = anchor.getBoundingClientRect()
    pitch = a.height / BASE
    cell = pitch * 0.82
    canvas.width = w * d
    canvas.height = ht * d
    ctx.setTransform(d, 0, 0, d, 0, 0)
    dpr = d
    const x = a.left - c.left
    const y = a.bottom - c.top + pitch - cell
    ox = (x % pitch) - pitch
    oy = (y % pitch) - pitch
    col = Math.round((x - ox) / pitch)
    foot = Math.round((y - oy) / pitch)
    cols = Math.ceil((w - ox) / pitch)
    rows = Math.ceil((ht - oy) / pitch)
    paint()
  }
  function edge(x: number) {
    return smooth(Math.min(x, cols - x) / 8)
  }
  // drawn once; each frame only redraws the box around the word
  function paint() {
    if (!cols || !base) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = `rgb(${base.join(",")})`
    for (let x = 0; x < cols; x++) {
      ctx.globalAlpha = FIELD * edge(x)
      ctx.beginPath()
      for (let y = 0; y < rows; y++) {
        ctx.roundRect(ox + x * pitch, oy + y * pitch, cell, cell, cell * 0.22)
      }
      ctx.fill()
    }
    ctx.globalAlpha = 1
    draw(performance.now())
  }
  // the word can move without changing size, when a web font arrives or the line wraps
  function follow() {
    const c = canvas.getBoundingClientRect()
    const a = anchor.getBoundingClientRect()
    const k = [a.left - c.left, a.bottom - c.top, a.height]
      .map(Math.round)
      .join()
    if (k !== put) {
      put = k
      size()
    }
  }
  function lit(m: (typeof maps)[number], x: number, y: number) {
    const r = m.rows[y - foot + BASE]
    return r && r[x - col] === "#" ? 1 : 0
  }
  function draw(now: number) {
    if (!cols || !base) return
    const p = still ? 1 : Math.min((now - start) / TURN, 1)
    const a = maps[from]!
    const b = maps[to]!
    const span = Math.max(a.w, b.w)
    const wide = a.w + (b.w - a.w) * smooth(p)
    const x0 = Math.max(col - 27, 0)
    const x1 = Math.min(col + most + 27, cols)
    const y0 = Math.max(foot - BASE - 10, 0)
    const y1 = Math.min(foot + 11, rows)
    // on whole pixels, redrawing the cells it cuts, or its edge shows as a seam in the field
    const snap = (v: number) => Math.round(v * dpr) / dpr
    const l = snap(ox + x0 * pitch)
    const t = snap(oy + y0 * pitch)
    const r = snap(ox + x1 * pitch) - l
    const h = snap(oy + y1 * pitch) - t
    ctx.save()
    ctx.beginPath()
    ctx.rect(l, t, r, h)
    ctx.clip()
    ctx.clearRect(l, t, r, h)
    for (let y = Math.max(y0 - 1, 0); y < Math.min(y1 + 1, rows); y++) {
      for (let x = Math.max(x0 - 1, 0); x < Math.min(x1 + 1, cols); x++) {
        const u = lit(a, x, y)
        const v = lit(b, x, y)
        const q = smooth(
          (p - ((x - col + (y - foot + BASE) * 0.6) / (span + 6)) * 0.62) / 0.38
        )
        const on = u + (v - u) * q
        let dim = 0
        if (on < 1) {
          const dx = Math.max(col - x, x - col - wide, 0) / 26
          const dy = Math.max(foot - BASE - y, y - foot - 1, 0) / 9
          const near = smooth(1 - Math.sqrt(dx * dx + dy * dy))
          dim =
            (FIELD +
              near *
                (still
                  ? 0.1
                  : 0.1 +
                    0.05 * Math.sin(x * 0.08 + y * 0.12 - now * 0.0007))) *
            edge(x) *
            (1 - on)
        }
        if (on <= 0 && dim <= 0) continue
        const s = cell * (u !== v ? 1 - 0.55 * Math.sin(Math.PI * q) : 1)
        const k = (cell - s) / 2
        const m = q < 0.5 ? from : to
        ctx.beginPath()
        ctx.roundRect(ox + x * pitch + k, oy + y * pitch + k, s, s, cell * 0.22)
        if (dim > 0) {
          ctx.globalAlpha = dim
          ctx.fillStyle = `rgb(${base.join(",")})`
          ctx.fill()
        }
        if (on > 0) {
          ctx.globalAlpha = on * (0.88 + 0.12 * grain(x, y))
          ctx.fillStyle = blend(
            pairs[m]!,
            (x - col) / Math.max(maps[m]!.w - 1, 1)
          )
          ctx.fill()
        }
      }
    }
    ctx.restore()
    ctx.globalAlpha = 1
  }
  function go(i: number) {
    if (i === to) return
    from = to
    to = i
    start = since = performance.now()
    if (still || !seen) draw(start)
    onTurn(i)
  }
  function tick(now: number) {
    if (auto && now - since > HOLD + TURN) go((to + 1) % maps.length)
    if (now - last > (now - start < TURN + 60 ? 16 : 90)) {
      last = now
      follow()
      draw(now)
    }
    raf = requestAnimationFrame(tick)
  }

  const ro = new ResizeObserver(size)
  // its width changes when the web font arrives
  const lead = anchor.parentElement?.querySelector(".hc-services__lead")
  if (lead) ro.observe(lead)
  const io = new IntersectionObserver((e) => {
    const v = e[e.length - 1]!.isIntersecting
    if (v === seen) return
    seen = v
    since = performance.now()
    if (v && !still) raf = requestAnimationFrame(tick)
    else cancelAnimationFrame(raf)
  })
  const mo = new MutationObserver(() => {
    colors()
    paint()
  })
  colors()
  ro.observe(canvas)
  ro.observe(anchor)
  io.observe(canvas)
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"],
  })
  return {
    pick(i: number) {
      auto = false
      go(i)
    },
    stop() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
    },
  }
}

// Many fine lines moving as one sheet.
const silk: Draw = (ctx, w, ht, t, c) => {
  const n = 64
  const mid = ht * 0.47
  const g = ctx.createLinearGradient(0, 0, w, 0)
  g.addColorStop(0, css(c["glow-yellow"], 0.5))
  g.addColorStop(0.3, css(c["glow-orange"]))
  g.addColorStop(0.72, css(c["glow-purple"]))
  g.addColorStop(1, css(c["glow-purple"], 0.5))
  ctx.strokeStyle = g
  ctx.lineWidth = 1
  ctx.globalCompositeOperation = c.dark ? "lighter" : "source-over"
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1)
    ctx.globalAlpha =
      (c.dark ? 0.16 : 0.22) +
      0.62 *
        Math.pow(Math.sin(Math.PI * k), 2) *
        (0.55 + 0.45 * Math.sin(k * 9 + t * 0.9))
    ctx.beginPath()
    for (let x = -4; x <= w + 4; x += 6) {
      const u = x / w
      const fold = Math.sin(u * 4.2 + t * 0.55 + k * 1.5)
      const open = 0.62 + 0.38 * Math.sin(u * 3.4 + t * 0.35)
      const y =
        mid +
        fold * ht * 0.1 +
        (k - 0.5) *
          ht *
          0.46 *
          open *
          (0.35 + 0.65 * Math.cos(u * 2.6 - t * 0.42 + k * 1.3)) +
        Math.sin(u * 7 - t * 0.8 + k * 4) * 7
      if (x < 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = "source-over"
}

// A year of contribution squares, stood up as buildings.
const skyline: Draw = (ctx, w, ht, t, c) => {
  const nx = 19
  const ny = 11
  const s = Math.max(0.6, Math.min(0.95, w / 620, ht / 370))
  const a = 17 * s
  const b = 8.6 * s
  const gap = 0.14
  const ox = w * 0.5 - ((nx - ny) * a) / 2 - 4 * s
  const oy = ht * 0.46 - ((nx + ny) * b) / 2 + 30 * s
  type Pt = [number, number]
  function p(x: number, y: number, z: number): Pt {
    return [ox + (x - y) * a, oy + (x + y) * b - z]
  }
  function face(q: Pt[], fill: string | CanvasGradient) {
    ctx.beginPath()
    q.forEach((v, i) => {
      if (i) ctx.lineTo(v[0], v[1])
      else ctx.moveTo(v[0], v[1])
    })
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  const top = c.dark ? mix(c.line, c.ink, 0.07) : mix(c.surface, c.line, 0.75)
  const side = c.dark ? mix(c.surface, c.line, 0.75) : mix(c.line, c.ink, 0.05)
  const dark = c.dark ? mix(c.surface, c.line, 0.35) : mix(c.line, c.ink, 0.14)
  for (let y = 0; y < ny; y++) {
    for (let x = 0; x < nx; x++) {
      const r = grain(x + 3, y + 7)
      const dx = (x - nx * 0.5) / (nx * 0.5)
      const dy = (y - ny * 0.42) / (ny * 0.5)
      const hill = Math.max(0, 1 - (dx * dx + dy * dy) * 0.85)
      const wave = 0.5 + 0.5 * Math.sin(x * 0.55 - y * 0.4 - t * 0.9)
      const z = (5 + hill * (16 + 112 * r * r * (0.45 + 0.75 * wave))) * s
      const lit = smooth((z / s - 34) / 30)
      const tone = mix(
        c["glow-purple"],
        c["glow-orange"],
        smooth((x + (ny - y) * 0.5 - 5) / 15)
      )
      const x1 = x + 1 - gap
      const y1 = y + 1 - gap
      ctx.globalAlpha = Math.min(
        1,
        0.25 +
          1.1 *
            (1 -
              Math.max(Math.abs(dx), Math.abs((y - ny / 2) / (ny / 2)) * 0.9)) *
            2
      )
      const A = p(x, y1, z)
      const B = p(x1, y1, z)
      const C = p(x1, y, z)
      const D = p(x, y, z)
      const A0 = p(x, y1, 0)
      const B0 = p(x1, y1, 0)
      const C0 = p(x1, y, 0)
      const l = ctx.createLinearGradient(0, B[1], 0, B0[1])
      const m = ctx.createLinearGradient(0, B[1], 0, B0[1])
      l.addColorStop(0, css(mix(side, tone, lit * 0.72)))
      l.addColorStop(1, css(mix(side, tone, lit * 0.08)))
      m.addColorStop(0, css(mix(dark, tone, lit * 0.46)))
      m.addColorStop(1, css(mix(dark, tone, lit * 0.04)))
      face([A, B, B0, A0], l)
      face([B, C, C0, B0], m)
      face(
        [A, B, C, D],
        css(mix(top, c.dark ? mix(tone, [255, 255, 255], 0.18) : tone, lit))
      )
    }
  }
  ctx.globalAlpha = 1
}

function cssVars(vars: Record<string, string | number>) {
  return vars as React.CSSProperties
}

// A storefront taken apart: theme, apps and the data behind them.
function Layers() {
  return (
    <div className="hc-layers">
      <div className="hc-layers__stack">
        <div className="hc-sheet hc-sheet--data">
          {times(60, (i) => (
            <i key={i} style={cssVars({ "--n": grain(i, 4).toFixed(2) })} />
          ))}
        </div>
        <div className="hc-sheet hc-sheet--app">
          <div className="hc-sheet__bars">
            {[38, 56, 47, 72, 60, 88, 100].map((v, i) => (
              <i key={i} style={cssVars({ height: v + "%", "--n": i })} />
            ))}
          </div>
          <div className="hc-sheet__rows">
            {times(4, (i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <div className="hc-sheet hc-sheet--theme">
          <div className="hc-sheet__nav">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="hc-sheet__hero">
            <i />
            <i />
            <i />
          </div>
          <div className="hc-sheet__shop">
            {times(4, (i) => (
              <i key={i} />
            ))}
          </div>
        </div>
      </div>
      <span className="hc-layers__tag caption" style={cssVars({ "--z": 2 })}>
        Theme
      </span>
      <span className="hc-layers__tag caption" style={cssVars({ "--z": 1 })}>
        Apps
      </span>
      <span className="hc-layers__tag caption" style={cssVars({ "--z": 0 })}>
        Data
      </span>
    </div>
  )
}

// A keyboard typing "react".
function Keys() {
  return (
    <div className="hc-keys">
      {["1234567", "qwertyu", "asdfghj", "zxcvbnm", "  ___  "].map((row, r) => (
        <div key={r} className="hc-keys__row" style={cssVars({ "--r": r })}>
          {row.split("").map((ch, i) => {
            const n = "react".indexOf(ch)
            return (
              <i
                key={i}
                data-hit={n >= 0}
                style={n >= 0 ? cssVars({ "--n": n }) : undefined}
              >
                {/[a-z0-9]/.test(ch) ? ch : ""}
              </i>
            )
          })}
        </div>
      ))}
    </div>
  )
}

const SCENES = {
  layers: () => <Layers />,
  keys: () => <Keys />,
  silk: () => (
    <>
      <Stage draw={silk} />
      <div className="hc-ask">
        <span className="hc-ask__q small">Where is order 1042?</span>
        <span className="hc-ask__a small">
          Arrives Thursday. I told the customer.
        </span>
      </div>
    </>
  ),
  skyline: () => <Stage draw={skyline} />,
}

export type ServiceItem = {
  /** Finishes the sentence, drawn in cells. Letters a to z, spaces and periods; 11 or fewer. */
  word: string
  title: string
  /** One plain sentence. */
  text: string
  /** Fills the tile edge to edge: a built-in scene or your own element. */
  scene?: keyof typeof SCENES | React.ReactNode
  /** Defaults to the light sequence, by position. */
  tone?: Tone
}

// One sentence on the open page whose last word is written in cells, above a bento of scenes.
function Services({
  items,
  title = "What I do",
  lead = "I build",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** Exactly four. Slots in order: wide, small, small, wide. */
  items: ServiceItem[]
  title?: string
  lead?: string
}) {
  const [at, setAt] = React.useState(0)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const anchor = React.useRef<HTMLSpanElement>(null)
  const pen = React.useRef<ReturnType<typeof write>>(null)
  const words = React.useMemo(
    () =>
      items.map((it, i) => ({
        word: it.word,
        tone: it.tone ?? TONES[i % 4]!,
      })),
    [items]
  )

  React.useEffect(() => {
    const p = write(canvas.current!, anchor.current!, words, setAt)
    pen.current = p
    return () => p.stop()
  }, [words])

  const wide = Math.max(...words.map((w) => bitmap(w.word).w))

  return (
    <section className={cn("hc-services", className)} {...props}>
      <canvas ref={canvas} className="hc-services__cells" aria-hidden />
      <h2 className="hc-services__title label">{title}</h2>
      <p className="hc-services__line display">
        <span className="hc-services__lead">{lead}</span>{" "}
        <span
          ref={anchor}
          className="hc-services__word"
          aria-hidden
          style={cssVars({ "--hc-cols": wide })}
        />
        <span className="hc-services__sr">
          {words.map((w) => w.word).join(", ")}
        </span>
      </p>
      <div className="hc-services__grid">
        {items.map((it, i) => {
          const on = at === i
          const scene =
            typeof it.scene === "string" && it.scene in SCENES
              ? SCENES[it.scene as keyof typeof SCENES]()
              : it.scene
          return (
            <div
              key={it.word}
              className={`hc-tile hc-tile--${i + 1}`}
              data-tone={words[i]!.tone}
              data-on={on}
            >
              {scene && (
                <div className="hc-tile__scene" aria-hidden>
                  {scene}
                </div>
              )}
              <div className="hc-tile__text">
                <h3 className="hc-tile__name heading">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => pen.current?.pick(i)}
                  >
                    {it.title}
                  </button>
                </h3>
                <p className="body">{it.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { Services }
