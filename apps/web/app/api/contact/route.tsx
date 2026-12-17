import { checkBotId } from "botid/server"
import { after } from "next/server"
import { Resend } from "resend"

import { Received } from "@/emails/received"
import { EMAIL, RECEIVED } from "@/lib/content"

// The domain has to stay verified in Resend. It has no inbox, so every email sets replyTo.
const FROM = "Gabe at heycamps <hey@heycamps.dev>"

const text = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : ""

export async function POST(request: Request) {
  const { isBot } = await checkBotId()
  if (isBot) return new Response(null, { status: 403 })

  const data = await request.formData().catch(() => null)
  const email = text(data?.get("email") ?? null)
  const message = text(data?.get("message") ?? null).replace(/\r\n/g, "\n")
  if (
    !/^[^\s@<>,]+@[^\s@<>,]+$/.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 5000
  ) {
    return new Response(null, { status: 400 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { error } = await resend.emails.send({
    from: FROM,
    to: EMAIL,
    replyTo: email,
    subject: `New project message from ${email}`,
    text: message,
  })
  if (error) {
    console.error("Contact message not sent", error)
    return new Response(null, { status: 502 })
  }

  after(async () => {
    // Anyone can type someone else's address, so this never repeats the message
    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      replyTo: EMAIL,
      subject: RECEIVED.subject,
      react: <Received />,
      headers: { "Auto-Submitted": "auto-replied" },
    })
    if (error) console.error("Automatic reply not sent", error)
  })
  return new Response(null, { status: 204 })
}
