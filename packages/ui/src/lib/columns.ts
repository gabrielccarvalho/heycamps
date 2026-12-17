import { css, mix, type Rgb } from "@workspace/ui/lib/paint"
import type { Colors } from "@workspace/ui/heycamps/stage"

type Pt = [number, number]

const GAP = 0.14

// Square columns standing on a floor seen from above one corner. Paint them back to front: rows of y, then x.
export function columns(
  ctx: CanvasRenderingContext2D,
  c: Colors,
  { ox, oy, a, b }: { ox: number; oy: number; a: number; b: number }
) {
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

  return (
    x: number,
    y: number,
    z: number,
    lit: number,
    tone: Rgb,
    // the sides take the light of the top unless they are given their own
    wall = { lit, tone }
  ) => {
    const x1 = x + 1 - GAP
    const y1 = y + 1 - GAP
    const A = p(x, y1, z)
    const B = p(x1, y1, z)
    const C = p(x1, y, z)
    const D = p(x, y, z)
    const A0 = p(x, y1, 0)
    const B0 = p(x1, y1, 0)
    const C0 = p(x1, y, 0)
    const l = ctx.createLinearGradient(0, B[1], 0, B0[1])
    const m = ctx.createLinearGradient(0, B[1], 0, B0[1])
    l.addColorStop(0, css(mix(side, wall.tone, wall.lit * 0.72)))
    l.addColorStop(1, css(mix(side, wall.tone, wall.lit * 0.08)))
    m.addColorStop(0, css(mix(dark, wall.tone, wall.lit * 0.46)))
    m.addColorStop(1, css(mix(dark, wall.tone, wall.lit * 0.04)))
    face([A, B, B0, A0], l)
    face([B, C, C0, B0], m)
    face(
      [A, B, C, D],
      css(mix(top, c.dark ? mix(tone, [255, 255, 255], 0.18) : tone, lit))
    )
  }
}
