import { BOOKING, RECEIVED, SOCIAL, URL } from "@/lib/content"

// the dark theme from tokens.css, which an email can't read
const GROUND = "#0a0b0b"
const LINE = "#242928"
const BORDER = "#65706c"
const INK = "#edf1ef"
const MUTED = "#98a29e"
const KEY_SIDE = "#8e908f"

const SANS = "Geist, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"
const MONO =
  "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

const small = { fontFamily: SANS, fontSize: 14, lineHeight: "20px" }
const lead = {
  margin: 0,
  color: INK,
  fontFamily: MONO,
  fontSize: 16,
  lineHeight: "26px",
}

const IMG = `${URL}/img/email`

// What someone gets after writing through the contact form. Mail clients need tables, inline styles and no SVG.
export function Received() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width" />
        <meta name="color-scheme" content="dark" />
        <meta name="supported-color-schemes" content="dark" />
        <title>{RECEIVED.subject}</title>
      </head>
      <body style={{ margin: 0, padding: 0, background: GROUND }}>
        <table
          role="presentation"
          width="100%"
          cellPadding={0}
          cellSpacing={0}
          bgcolor={GROUND}
          style={{ background: GROUND }}
        >
          <tbody>
            <tr>
              <td align="center">
                <table
                  role="presentation"
                  width="100%"
                  cellPadding={0}
                  cellSpacing={0}
                  style={{ maxWidth: 600, textAlign: "left" }}
                >
                  <tbody>
                    <tr>
                      <td style={{ padding: "32px 32px 8px" }}>
                        <a
                          href={URL}
                          style={{
                            color: INK,
                            fontFamily: SANS,
                            fontSize: 20,
                            fontWeight: 600,
                            letterSpacing: "-0.05em",
                            lineHeight: "28px",
                            textDecoration: "none",
                          }}
                        >
                          <img
                            src={`${IMG}/logo.png`}
                            alt=""
                            height={28}
                            style={{
                              marginRight: 8,
                              border: 0,
                              verticalAlign: "middle",
                            }}
                          />
                          heycamps
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <h1 style={{ margin: 0 }}>
                          <picture>
                            <source
                              media="(prefers-reduced-motion: reduce)"
                              srcSet={`${IMG}/hello.png`}
                            />
                            <img
                              src={`${IMG}/hello.gif`}
                              alt={RECEIVED.heading}
                              width={600}
                              style={{
                                display: "block",
                                width: "100%",
                                height: "auto",
                                border: 0,
                                color: INK,
                                fontFamily: SANS,
                                fontSize: 36,
                                fontWeight: 600,
                                letterSpacing: "-0.03em",
                                lineHeight: "42px",
                              }}
                            />
                          </picture>
                        </h1>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "16px 32px 0" }}>
                        <p style={lead}>{RECEIVED.text}</p>
                        {BOOKING && (
                          <>
                            <p style={{ ...lead, marginTop: 16 }}>
                              {RECEIVED.call}
                            </p>
                            <p style={{ margin: "32px 0 0" }}>
                              <a
                                href={BOOKING}
                                style={{
                                  ...small,
                                  display: "inline-block",
                                  padding: "12px 18px",
                                  borderBottom: `4px solid ${KEY_SIDE}`,
                                  borderRadius: 10,
                                  background: INK,
                                  color: GROUND,
                                  fontWeight: 500,
                                  textDecoration: "none",
                                }}
                              >
                                Book a call&nbsp;&nbsp;→
                              </a>
                            </p>
                          </>
                        )}
                        <p style={{ ...lead, marginTop: 32, color: MUTED }}>
                          {RECEIVED.more}
                        </p>
                        <p style={{ ...lead, marginTop: 32 }}>Gabe</p>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "48px 32px" }}>
                        <div
                          style={{
                            ...small,
                            paddingTop: 24,
                            borderTop: `1px solid ${LINE}`,
                            color: MUTED,
                          }}
                        >
                          {SOCIAL.map((it) => (
                            <a
                              key={it.label}
                              href={it.href}
                              style={{
                                display: "inline-block",
                                marginRight: 24,
                                color: INK,
                                textDecorationLine: "underline",
                                textDecorationColor: BORDER,
                                textUnderlineOffset: 4,
                              }}
                            >
                              {it.label}
                            </a>
                          ))}
                          <p style={{ margin: "16px 0 0" }}>{RECEIVED.note}</p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  )
}
