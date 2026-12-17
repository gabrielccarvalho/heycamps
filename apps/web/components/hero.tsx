"use client"

import * as React from "react"

import { Backdrop } from "@workspace/ui/heycamps/backdrop"
import { Button } from "@workspace/ui/heycamps/button"
import { Process } from "@workspace/ui/heycamps/process"

import { AVAILABLE } from "@/lib/content"

const LINES = [
  ["From ", "sketch"],
  ["to ", "code"],
  ["to ", "live product"],
]

export function Hero() {
  const [step, setStep] = React.useState(0)

  return (
    <Backdrop className="hero" id="top">
      <div className="w">
        <div className="say">
          <h1 className="display hc-steps">
            {LINES.map(([lead, word], i) => (
              <span key={i} data-on={step === i}>
                {lead}
                <b>{word}</b>{" "}
              </span>
            ))}
          </h1>
          <p className="lead">
            I plan, design and build Shopify and Next.js stores, and the web
            apps and AI tools around them. You work with one senior engineer and
            architect from the first call to launch.
          </p>
          <div className="row">
            <Button href="#contact" arrow>
              Start a project
            </Button>
            <Button href="#work" variant="secondary">
              See my work
            </Button>
          </div>
          {AVAILABLE && <p className="free small">{AVAILABLE}</p>}
        </div>
        <Process onStep={setStep} />
      </div>
    </Backdrop>
  )
}
