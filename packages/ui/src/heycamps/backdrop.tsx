"use client"

import * as React from "react"

import { css, grain, mix, smooth, type Rgb } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"
import { Stage, type Draw } from "@workspace/ui/heycamps/stage"

// A plane of contribution squares running out to lights very far away.
const horizon: Draw = (ctx, w, ht, t, c) => {
  const hy = ht * 0.7
  const cx = w * 0.5
  const f = Math.max(w, 900) * 0.62
  const rise = ht * 0.32
  const roll = (t * 0.4) % 1
  const step = Math.floor(t * 0.4)
  const line = hy + rise / 14.5
  const P = c["glow-purple"]
  const O = c["glow-orange"]
  const Y = c["glow-yellow"]
  const G = c["glow-green"]
  const cols = Math.ceil(((w / f) * 14) / 0.27 / 2) + 2
  function hue(u: number) {
    u = Math.min(Math.max(u, 0), 1) * 3
    return u < 1 ? mix(P, O, u) : u < 2 ? mix(O, Y, u - 1) : mix(Y, G, u - 2)
  }
  const lights: [number, Rgb, number][] = [
    [0.1, P, 0.3],
    [0.38, O, 0.24],
    [0.63, Y, 0.2],
    [0.9, G, 0.3],
  ]
  lights.forEach(([at, tone, size], n) => {
    const x = w * (at + 0.02 * Math.sin(t * 0.12 + n))
    const rad = Math.max(w, 700) * size
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rad)
    const fade: [number, number][] = [
      [0, 0.3],
      [0.2, 0.17],
      [0.5, 0.05],
      [1, 0],
    ]
    fade.forEach(([o, a]) => {
      g.addColorStop(o, css(tone, a * (c.dark ? 1 : 1.1)))
    })
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, w, line)
    ctx.clip()
    ctx.translate(x, line)
    ctx.scale(1, 0.5)
    ctx.fillStyle = g
    ctx.fillRect(-rad, -rad, rad * 2, rad * 2)
    ctx.restore()
  })
  for (let row = 45; row >= 0; row--) {
    const z0 = 0.9 + (row - roll) * 0.3
    const z1 = z0 + 0.25
    if (z0 < 0.6) continue
    const far = smooth((z0 - 2) / 8)
    const show = smooth((46 - row + roll) / 5)
    const near = smooth((z0 - 0.6) / 1.3)
    // from the edges inward, so inner blocks cover outer ones
    for (let k = cols * 2 + 1; k >= 0; k--) {
      const i = k % 2 ? (k - 1) / 2 : -k / 2 - 1
      const x0 = i * 0.27 + 0.02
      const x1 = x0 + 0.23
      const a = cx + (x0 * f) / z0
      const b = cx + (x1 * f) / z0
      if (b < -40 || a > w + 40) continue
      const d = cx + (x0 * f) / z1
      const e = cx + (x1 * f) / z1
      const id = row + step
      const g1 = grain(i + 40, id)
      const u = (a + b) / 2 / w
      const wave = 0.5 + 0.5 * Math.sin(i * 0.5 + id * 0.7 + t * 0.35)
      const lit = smooth((g1 * 0.72 + wave * 0.4 - 0.88 + far * 0.2) / 0.2)
      const up = (0.01 + lit * (0.03 + 0.14 * g1 * wave)) * rise
      const s0 = hy + rise / z0
      const s1 = hy + rise / z1
      const u0 = (up * 1.6) / z0
      const u1 = (up * 1.6) / z1
      const col = hue(u)
      const top = mix(
        c.dark ? mix(c.ground, c.line, 0.75) : mix(c.ground, c.line, 0.8),
        col,
        lit * (0.35 + 0.65 * far)
      )
      const front = mix(
        c.dark ? c.ground : mix(c.line, c.ink, 0.06),
        col,
        lit * (0.2 + 0.4 * far)
      )
      // fades into the ground, so blocks stay opaque to each other
      const solid = near * (0.5 + 0.5 * Math.max(far, lit))
      ctx.globalAlpha = show
      ctx.fillStyle = css(mix(c.ground, front, solid))
      ctx.fillRect(a, s0 - u0, b - a, u0 + 0.6)
      if (lit > 0.02 && (a > cx || b < cx)) {
        const n0 = a > cx ? a : b
        const n1 = a > cx ? d : e
        ctx.fillStyle = css(
          mix(
            c.ground,
            mix(front, c.dark ? [0, 0, 0] : c.ink, c.dark ? 0.3 : 0.12),
            solid
          )
        )
        ctx.beginPath()
        ctx.moveTo(n0, s0 - u0)
        ctx.lineTo(n1, s1 - u1)
        ctx.lineTo(n1, s1)
        ctx.lineTo(n0, s0 + 0.6)
        ctx.closePath()
        ctx.fill()
      }
      ctx.fillStyle = css(mix(c.ground, top, solid))
      ctx.beginPath()
      ctx.moveTo(a, s0 - u0)
      ctx.lineTo(b, s0 - u0)
      ctx.lineTo(e, s1 - u1)
      ctx.lineTo(d, s1 - u1)
      ctx.closePath()
      ctx.fill()
    }
  }
  ctx.globalAlpha = 1
}

function Backdrop({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("hc-far", className)} {...props}>
      <div className="hc-far__sky" aria-hidden>
        <Stage draw={horizon} />
      </div>
      <div className="hc-far__body">{children}</div>
    </div>
  )
}

export { Backdrop }
