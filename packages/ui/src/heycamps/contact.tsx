"use client"

import * as React from "react"

import { css, grain, mix, smooth, type Rgb } from "@workspace/ui/lib/paint"
import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/heycamps/button"
import { Stage, type Draw } from "@workspace/ui/heycamps/stage"

type Hand = { down: boolean; word: string }
type Pt = [number, number]

// A giant key on a floor of squares. hand.down is shared with the real button; every press sends a ring of light outward.
function greet(hand: Hand): Draw {
  let depth = 0
  let rings = [{ at: 4.2, k: 0.8 }]
  let held = false
  let next = 9
  let seen = 0
  return (ctx, w, ht, t, c) => {
    const small = w <= 1000
    const x0 = small ? w * 0.5 : Math.min(w * 0.76, w * 0.5 + 322)
    const y0 = small ? ht - 176 : ht * 0.5
    const a = small ? 15.5 : Math.min(21, w / 52)
    const b = a * 0.53
    const K = 3.35
    const dt = Math.min(Math.max(t - seen, 0), 0.1)
    const self = t > next && t < next + 0.22
    const down = hand.down || self
    seen = t
    if (down && !held) rings.push({ at: t, k: hand.down ? 1.25 : 0.85 })
    if (!down && held) next = t + 5.5
    if (hand.down) next = t + 5.5
    held = down
    rings = rings.filter((q) => t - q.at < 4)
    depth += ((down ? 1 : 0) - depth) * Math.min(1, dt * (down ? 26 : 11))
    function p(u: number, v: number, z = 0): Pt {
      return [x0 + (u + v) * a, y0 + (v - u) * b - z]
    }
    const P = c["glow-purple"]
    const O = c["glow-orange"]
    const Y = c["glow-yellow"]
    const G = c["glow-green"]
    function hue(f: number) {
      f = Math.min(Math.max(f, 0), 1) * 3
      return f < 1 ? mix(P, O, f) : f < 2 ? mix(O, Y, f - 1) : mix(Y, G, f - 2)
    }
    function quad(q: Pt[], fill: Rgb) {
      ctx.fillStyle = css(fill)
      ctx.beginPath()
      ctx.moveTo(q[0]![0], q[0]![1])
      ctx.lineTo(q[1]![0], q[1]![1])
      ctx.lineTo(q[2]![0], q[2]![1])
      ctx.lineTo(q[3]![0], q[3]![1])
      ctx.closePath()
      ctx.fill()
    }

    // floor, painted back to front
    const N = small ? 13 : 19
    const idle = c.dark
      ? mix(c.ground, c.line, 0.62)
      : mix(c.ground, c.line, 0.7)
    const side = c.dark ? mix(c.ground, c.line, 0.3) : mix(c.line, c.ink, 0.1)
    for (let m = -2 * N; m <= 2 * N; m++) {
      for (let v = -N; v <= N; v++) {
        const u = v - m
        if (u < -N || u > N) continue
        const o = p(u, v)
        if (o[0] < -a * 2 || o[0] > w + a * 2 || o[1] < -a || o[1] > ht + a * 2)
          continue
        const d = Math.pow(
          Math.pow(Math.abs(u), 3.2) + Math.pow(Math.abs(v), 3.2),
          1 / 3.2
        )
        const e = Math.sqrt(u * u + v * v)
        if (d < K - 0.6) continue
        const edge =
          smooth((N - e) / (N * 0.62)) *
          (small ? 1 : smooth((o[0] - w * 0.2) / (w * 0.26)))
        if (edge < 0.01) continue
        const near =
          Math.exp(-Math.max(0, d - K) / (1.15 + depth * 0.9)) *
          (0.62 + 0.1 * Math.sin(t * 1.1 + u * 0.4) + depth * 0.6)
        let wave = 0
        rings.forEach((q) => {
          const age = t - q.at
          const gap = d - K - age * 5.4
          wave +=
            q.k * Math.exp((-gap * gap) / 1.5) * Math.max(0, 1 - age / 3.4)
        })
        // quiet behind the words
        wave *= small ? 1 : smooth((o[0] - x0 + a * 15) / (a * 7))
        const lit = Math.min(
          1,
          near + wave * (0.65 + 0.35 * grain(u + 50, v + 50))
        )
        const z = ((wave * 13 + grain(u + 9, v + 31) * 2.2) * a) / 28
        const col = hue(0.5 + (u + v) / 17)
        const h0 = 0.43
        const A = p(u - h0, v - h0, z)
        const B = p(u + h0, v - h0, z)
        const C = p(u + h0, v + h0, z)
        const D = p(u - h0, v + h0, z)
        const dz = z + (3.5 * a) / 28
        ctx.globalAlpha = edge
        const face = mix(
          side,
          mix(col, c.dark ? [0, 0, 0] : c.ink, c.dark ? 0.45 : 0.22),
          lit * 0.9
        )
        quad([D, C, [C[0], C[1] + dz], [D[0], D[1] + dz]], face)
        quad(
          [A, D, [D[0], D[1] + dz], [A[0], A[1] + dz]],
          mix(face, [0, 0, 0], c.dark ? 0.3 : 0.1)
        )
        quad([A, B, C, D], mix(idle, col, lit * 0.95))
      }
    }

    // light pooled around the key
    ctx.save()
    ctx.translate(x0, y0 + 10)
    ctx.scale(1, 0.56)
    ctx.globalCompositeOperation = c.dark ? "lighter" : "multiply"
    const pools: [number, Rgb][] = [
      [-0.62, P],
      [-0.2, O],
      [0.25, Y],
      [0.66, G],
    ]
    pools.forEach(([at, tone]) => {
      const R = a * 8.5
      const gx = at * a * 8
      const g = ctx.createRadialGradient(gx, 0, 0, gx, 0, R)
      const k = (c.dark ? 0.2 : 0.16) + depth * 0.2
      g.addColorStop(0, css(c.dark ? tone : mix(tone, [255, 255, 255], 0.2), k))
      g.addColorStop(0.45, css(tone, k * 0.35))
      g.addColorStop(1, css(tone, 0))
      ctx.fillStyle = g
      ctx.fillRect(gx - R, -R, R * 2, R * 2)
    })
    ctx.restore()

    // the key: slices stacked from the floor up, narrowing toward the top
    const tall = a * 2.5
    const sink = depth * a * 1.15
    const cap = c.dark ? c.ink : mix(c.ink, [255, 255, 255], 0.1)
    const n = Math.ceil(tall)
    const base = ctx.getTransform()
    function plate(half: number, z: number) {
      ctx.setTransform(
        new DOMMatrix([a, -b, a, b, x0, y0 - z]).preMultiplySelf(base)
      )
      ctx.beginPath()
      ctx.roundRect(-half, -half, half * 2, half * 2, half * 0.3)
    }
    ctx.globalAlpha = 1
    ctx.fillStyle = css([0, 0, 0], c.dark ? 0.75 : 0.28)
    plate(K * 1.03, -5)
    ctx.fill()
    for (let i = 0; i <= n; i++) {
      const f = i / n
      const z1 = f * tall - sink
      if (z1 < -2) continue
      const half = K * (1 - 0.15 * Math.pow(f, 1.5))
      const tone = mix(
        mix(cap, [0, 0, 0], c.dark ? 0.62 : 0.6),
        mix(cap, [0, 0, 0], c.dark ? 0.3 : 0.1),
        f
      )
      const under = Math.pow(1 - f, 2.2) * (0.5 + depth * 0.4)
      const g2 = ctx.createLinearGradient(-half, -half, half, half)
      ;[0, 0.36, 0.5, 0.64, 1].forEach((q) => {
        g2.addColorStop(
          q,
          css(
            mix(
              mix(tone, [0, 0, 0], q < 0.5 ? 0.26 * (1 - q) : 0),
              hue(q),
              under
            )
          )
        )
      })
      ctx.fillStyle = g2
      plate(half, z1)
      ctx.fill()
    }
    const T = K * 0.85
    const zt = tall - sink
    const top = ctx.createLinearGradient(-T, T, T, -T)
    top.addColorStop(0, css(mix(cap, [0, 0, 0], c.dark ? 0.12 : 0.25)))
    top.addColorStop(0.55, css(cap))
    top.addColorStop(1, css(mix(cap, [255, 255, 255], c.dark ? 0.5 : 0.16)))
    ctx.fillStyle = top
    plate(T, zt)
    ctx.fill()
    const dish = ctx.createRadialGradient(0.4, -0.4, 0.2, 0, 0, T * 1.25)
    dish.addColorStop(0, css([0, 0, 0], c.dark ? 0.09 : 0.28))
    dish.addColorStop(0.75, css([0, 0, 0], 0))
    dish.addColorStop(1, css([255, 255, 255], c.dark ? 0.4 : 0.1))
    ctx.fillStyle = dish
    plate(T * 0.9, zt)
    ctx.fill()
    ctx.lineWidth = 0.035
    ctx.strokeStyle = css([255, 255, 255], c.dark ? 0.9 : 0.28)
    plate(T, zt)
    ctx.stroke()
    // legend
    plate(T, zt)
    ctx.scale(0.02, 0.02)
    ctx.fillStyle = ctx.strokeStyle = css(c.dark ? c.ground : [255, 255, 255])
    ctx.font = "600 118px " + c.font
    ctx.textBaseline = "alphabetic"
    if ("letterSpacing" in ctx) ctx.letterSpacing = "-6px"
    ctx.fillText(hand.word, -112, 6)
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"
    ctx.lineWidth = 9
    ctx.lineCap = ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(104, 44)
    ctx.lineTo(104, 88)
    ctx.lineTo(40, 88)
    ctx.moveTo(62, 66)
    ctx.lineTo(40, 88)
    ctx.lineTo(62, 110)
    ctx.stroke()
    ctx.setTransform(base)
  }
}

// The closing section: an invitation beside a giant key that does what the main button does.
function Contact({
  email,
  href,
  label = "Get in touch",
  title = "Tell me what you are building",
  action = "Email me",
  word = "hey",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** Drives "Copy address", and the main button and the key when there is no `href`. */
  email: string
  /** Leads somewhere other than the email, such as a booking page. Opens in a new tab. */
  href?: string
  label?: string
  title?: React.ReactNode
  action?: string
  /** What the key says, three or four letters. */
  word?: string
}) {
  const hand = React.useRef<Hand>({ down: false, word })
  const scene = React.useRef<Draw>(null)
  const timer = React.useRef(0)
  const [copied, setCopied] = React.useState(false)
  const mail = `mailto:${email}`
  const to = href ?? mail
  const away = href
    ? { target: "_blank", rel: "noopener noreferrer" }
    : undefined

  const draw = React.useCallback<Draw>((...args) => {
    scene.current ??= greet(hand.current)
    scene.current(...args)
  }, [])

  function hold() {
    hand.current.down = true
  }

  React.useEffect(() => {
    const keep = hand.current
    function drop() {
      keep.down = false
    }
    window.addEventListener("pointerup", drop)
    window.addEventListener("pointercancel", drop)
    window.addEventListener("blur", drop)
    return () => {
      clearTimeout(timer.current)
      window.removeEventListener("pointerup", drop)
      window.removeEventListener("pointercancel", drop)
      window.removeEventListener("blur", drop)
    }
  }, [])

  function copy() {
    navigator.clipboard.writeText(email).then(
      () => {
        setCopied(true)
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setCopied(false), 2400)
      },
      () => {
        window.location.href = mail
      }
    )
  }

  return (
    <section className={cn("hc-contact", className)} {...props}>
      <div className="hc-contact__scene" aria-hidden>
        <Stage draw={draw} />
        <a
          className="hc-contact__key"
          href={to}
          {...away}
          tabIndex={-1}
          draggable={false}
          onPointerDown={hold}
        />
      </div>
      <div className="hc-contact__body">
        <p className="hc-contact__label label">{label}</p>
        <h2 className="hc-contact__title display">{title}</h2>
        {children && <p className="hc-contact__text lead">{children}</p>}
        <div className="hc-contact__row">
          <Button
            href={to}
            {...away}
            arrow
            onPointerDown={hold}
            onKeyDown={(e) => {
              if (e.key === "Enter") hold()
            }}
            onKeyUp={() => {
              hand.current.down = false
            }}
          >
            {action}
          </Button>
          {email && (
            <Button variant="secondary" onClick={copy}>
              {copied ? "Copied" : "Copy address"}
            </Button>
          )}
        </div>
        <span className="hc-services__sr" role="status">
          {copied ? "Address copied" : ""}
        </span>
      </div>
    </section>
  )
}

export { Contact }
