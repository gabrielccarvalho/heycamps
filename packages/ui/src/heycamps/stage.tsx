"use client"

import * as React from "react"

import { rgb, stillMotion, type Rgb } from "@workspace/ui/lib/paint"

const NAMED = [
  "ground",
  "surface",
  "surface-inset",
  "line",
  "ink",
  "glow-green",
  "glow-yellow",
  "glow-orange",
  "glow-purple",
] as const

export type Colors = Record<(typeof NAMED)[number], Rgb> & {
  toneA: Rgb
  toneB: Rgb
  font: string
  mono: string
  dark: boolean
}

export type Draw = (
  ctx: CanvasRenderingContext2D,
  w: number,
  ht: number,
  t: number,
  c: Colors
) => void

// A canvas that redraws while visible. Time eases up to full speed once it starts.
function Stage({ draw }: { draw: Draw }) {
  const ref = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const el = ref.current!
    const ctx = el.getContext("2d")!
    const still = stillMotion()
    let raf = 0
    let last = 0
    let t = 6
    let speed = 0.4
    let seen = false
    let c = {} as Colors

    function colors() {
      const css = getComputedStyle(el)
      const next = {} as Colors
      NAMED.forEach((n) => {
        next[n] = rgb(ctx, css.getPropertyValue("--" + n))
      })
      next.toneA = rgb(ctx, css.getPropertyValue("--hc-tone"))
      next.toneB = rgb(ctx, css.getPropertyValue("--hc-tone-2"))
      next.font = css.getPropertyValue("--font-sans").trim() || "sans-serif"
      next.mono = css.getPropertyValue("--font-mono").trim() || "monospace"
      next.dark = next.ink[0] > 128
      c = next
    }
    function paint() {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      const w = el.clientWidth
      const ht = el.clientHeight
      if (!w) return
      if (el.width !== Math.round(w * d) || el.height !== Math.round(ht * d)) {
        el.width = Math.round(w * d)
        el.height = Math.round(ht * d)
      }
      ctx.setTransform(d, 0, 0, d, 0, 0)
      ctx.clearRect(0, 0, w, ht)
      draw(ctx, w, ht, t, c)
    }
    function tick(now: number) {
      if (now - last > 30) {
        speed += (1 - speed) * 0.06
        t += (Math.min(now - last, 60) / 1000) * speed
        last = now
        paint()
      }
      raf = requestAnimationFrame(tick)
    }

    const ro = new ResizeObserver(paint)
    const io = new IntersectionObserver((e) => {
      const v = e[e.length - 1]!.isIntersecting
      if (v === seen) return
      seen = v
      if (v && !still) raf = requestAnimationFrame(tick)
      else cancelAnimationFrame(raf)
    })
    const mo = new MutationObserver(() => {
      colors()
      paint()
    })
    colors()
    ro.observe(el)
    io.observe(el)
    el.addEventListener("hc-paint", paint)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      el.removeEventListener("hc-paint", paint)
    }
  }, [draw])

  return <canvas ref={ref} className="hc-stage" />
}

export { Stage }
