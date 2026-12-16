"use client"

import * as React from "react"

import {
  css,
  mix,
  rgb,
  smooth,
  stillMotion,
  TONES,
  type Rgb,
  type Tone,
} from "@workspace/ui/lib/paint"

export type AtmosphereStop = {
  /** The id of the section this light belongs to. */
  id: string
  /** Which point of the section counts, 0 (top) to 1 (bottom). Defaults to 0.5. */
  at?: number
  /** Keep hues that sit next to each other: green, yellow, orange, purple. */
  tones: [Tone, Tone]
  /** Center of the first light on the screen: x and y, 0 to 1. */
  first: [number, number]
  second: [number, number]
}

type Aim = {
  a: Rgb
  b: Rgb
  ax: number
  ay: number
  bx: number
  by: number
  open: number
}

// The canvas paints this much stronger and .hc-air fades it back: faint paint rounds into visible rings.
const GAIN = 4

// One light behind the whole page. It moves and changes hue between sections, and squares show faintly where it falls.
function Atmosphere({ stops }: { stops: AtmosphereStop[] }) {
  const ref = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const el = ref.current!
    const ctx = el.getContext("2d")!
    const still = stillMotion()
    const glow = document.createElement("canvas")
    const gx = glow.getContext("2d")!
    const grid = document.createElement("canvas")
    const tx = grid.getContext("2d")!
    const hues = {} as Record<Tone, Rgb>
    let marks: { y: number; s: AtmosphereStop }[] = []
    let dark = true
    let now: Aim | null = null
    let raf = 0
    let last = 0
    let was = -1
    let moved = 0
    let w = 0
    let ht = 0
    let d = 1
    let tile: CanvasPattern | null = null
    let step = 1

    function colors() {
      const style = getComputedStyle(el)
      TONES.forEach((n) => {
        hues[n] = rgb(ctx, style.getPropertyValue("--glow-" + n))
      })
      dark = rgb(ctx, style.getPropertyValue("--ink"))[0] > 128
    }
    function measure() {
      d = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      ht = window.innerHeight
      el.width = grid.width = Math.round(w * d)
      el.height = grid.height = Math.round(ht * d)
      glow.width = 160
      glow.height = Math.max(60, Math.round((160 * ht) / w))
      const p = document.createElement("canvas")
      const px = p.getContext("2d")!
      const size = Math.max(2, Math.round(2.5 * d))
      step = Math.round(24 * d)
      p.width = p.height = step
      px.fillStyle = "#fff"
      px.beginPath()
      px.roundRect(0, 0, size, size, 0.6 * d)
      px.fill()
      tile = tx.createPattern(p, "repeat")
      marks = stops.flatMap((s) => {
        const t = document.getElementById(s.id)
        if (!t) return []
        const b = t.getBoundingClientRect()
        return [{ y: b.top + window.scrollY + b.height * (s.at ?? 0.5), s }]
      })
    }
    function aim(): Aim {
      const y = window.scrollY + ht / 2
      let i = 0
      while (i < marks.length - 2 && y > marks[i + 1]!.y) i++
      const a = marks[i]!
      const b = marks[Math.min(i + 1, marks.length - 1)]!
      const f = a === b ? 0 : smooth((y - a.y) / (b.y - a.y))
      function m(k: "first" | "second", n: 0 | 1) {
        return a.s[k][n] + (b.s[k][n] - a.s[k][n]) * f
      }
      return {
        a: mix(hues[a.s.tones[0]], hues[b.s.tones[0]], f),
        b: mix(hues[a.s.tones[1]], hues[b.s.tones[1]], f),
        ax: m("first", 0),
        ay: m("first", 1),
        bx: m("second", 0),
        by: m("second", 1),
        open: Math.sin(Math.PI * f),
      }
    }
    function pool(x: number, y: number, r: number, col: Rgb, k: number) {
      const g = gx.createRadialGradient(0, 0, 0, 0, 0, r)
      const fade: [number, number][] = [
        [0, 1],
        [0.2, 0.78],
        [0.42, 0.42],
        [0.64, 0.16],
        [0.84, 0.035],
        [1, 0],
      ]
      fade.forEach(([o, a]) => g.addColorStop(o, css(col, a * k)))
      gx.save()
      gx.translate(x, y)
      gx.scale(1, 0.72)
      gx.fillStyle = g
      gx.fillRect(-r, -r, r * 2, r * 2)
      gx.restore()
    }
    function paint(t: number) {
      if (!marks.length || !tile) return
      const to = aim()
      const ease = now && !still ? 0.06 : 1
      if (!now) now = to
      else {
        now = {
          a: mix(now.a, to.a, ease),
          b: mix(now.b, to.b, ease),
          ax: now.ax + (to.ax - now.ax) * ease,
          ay: now.ay + (to.ay - now.ay) * ease,
          bx: now.bx + (to.bx - now.bx) * ease,
          by: now.by + (to.by - now.by) * ease,
          open: now.open + (to.open - now.open) * ease,
        }
      }
      const W = glow.width
      const H = glow.height
      const sway = still ? 0 : t * 0.00012
      const R = Math.max(W * 0.46, H * 0.7)
      gx.clearRect(0, 0, W, H)
      pool(
        W * (now.ax + 0.035 * Math.sin(sway)),
        H * (now.ay + 0.03 * Math.cos(sway * 1.3)),
        R,
        now.a,
        1
      )
      pool(
        W * (now.bx + 0.04 * Math.cos(sway * 0.8)),
        H * (now.by + 0.03 * Math.sin(sway * 1.1)),
        R * 0.86,
        now.b,
        0.85
      )

      // squares, cut out of the light and crossed by one slow swell
      tx.globalCompositeOperation = "source-over"
      tx.clearRect(0, 0, grid.width, grid.height)
      const slip = -(window.scrollY * d * 0.55) % step
      tx.save()
      tx.translate((grid.width / 2) % step, slip)
      tx.fillStyle = tile
      tx.fillRect(-step, -step, grid.width + step * 2, grid.height + step * 2)
      tx.restore()
      tx.globalCompositeOperation = "source-in"
      tx.drawImage(glow, 0, 0, grid.width, grid.height)
      tx.globalCompositeOperation = "destination-in"
      const v = tx.createLinearGradient(0, 0, grid.width, grid.height * 0.9)
      const turn = still ? 0 : t * 0.00022
      for (let i = 0; i <= 10; i++) {
        const k = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(i * 0.95 - turn), 2)
        v.addColorStop(i / 10, `rgba(0,0,0,${k.toFixed(3)})`)
      }
      tx.fillStyle = v
      tx.fillRect(0, 0, grid.width, grid.height)

      ctx.clearRect(0, 0, el.width, el.height)
      ctx.globalAlpha = GAIN * ((dark ? 0.05 : 0.065) + 0.02 * now.open)
      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(glow, 0, 0, el.width, el.height)
      ctx.globalAlpha =
        GAIN * ((dark ? 0.04 : 0.08) + (dark ? 0.06 : 0.08) * now.open)
      ctx.drawImage(grid, 0, 0)
      ctx.globalAlpha = 1
    }
    function tick(t: number) {
      if (window.scrollY !== was) {
        was = window.scrollY
        moved = t
      }
      if (t - last > (t - moved < 1800 ? 24 : 90)) {
        last = t
        paint(t)
      }
      raf = requestAnimationFrame(tick)
    }
    function again() {
      measure()
      if (still) paint(0)
    }
    function slide() {
      paint(0)
    }

    const ro = new ResizeObserver(again)
    const mo = new MutationObserver(() => {
      colors()
      if (still) paint(0)
    })
    colors()
    measure()
    ro.observe(document.body)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    })
    window.addEventListener("resize", again)
    if (still) {
      paint(0)
      window.addEventListener("scroll", slide, { passive: true })
    } else raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener("resize", again)
      window.removeEventListener("scroll", slide)
    }
  }, [stops])

  return <canvas ref={ref} className="hc-air" aria-hidden />
}

export { Atmosphere }
