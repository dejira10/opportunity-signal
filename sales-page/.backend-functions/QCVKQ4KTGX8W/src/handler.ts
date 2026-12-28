import type { Env, Input, Output } from "./contract"
import { emails, origin } from "./emails"

const DOMAIN = "mail.getrankedmarketing.com"
const FROM = `GetRanked Marketing <team@${DOMAIN}>`
const REPLY_TO = "team@getrankedmarketing.com"

type Email = { subject: string; html: string; text: string }
type Ready = { site: string; name: string; before?: string; after?: string }

const escape = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const fill = (email: Email, marks: Record<string, string>): Email => {
  const put = (text: string, clean: (value: string) => string) => text.replace(/%([A-Z]+)%/g, (mark, name: string) => (name in marks ? clean(marks[name] ?? "") : mark))
  return { subject: email.subject, html: put(email.html, escape), text: put(email.text, (value) => value) }
}

/** The same reading of a web address as the page's `domainOf` (src/lib/link.ts). */
const domainOf = (value: string): string => value.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/[/?#:].*$/, "").replace(/^www\./, "").replace(/\.$/, "")

/** The site already built for this address, from the page's own lookup, so a new one needs no change here. */
const findReady = async (domain: string): Promise<Ready | null> => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ready:${domain}`))
  const key = Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("")
  const response = await fetch(`${origin}/ready/${key}.json`)
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`The list of finished sites answered ${response.status}.`)
  const found = (await response.json()) as Partial<Ready>
  if (!/^[0-9a-z]{12}$/.test(found.site ?? "") || !found.name) throw new Error("The list of finished sites has an entry that can't be read.")
  return found as Ready
}

/** Only a real web address is repeated back: the form takes any text, and this email must not carry it on. */
const theirs = (domain: string): string => (domain.length <= 80 && /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(domain) ? domain : "your website")

export default async function handler(input: Input, env: Env): Promise<Output> {
  const domain = domainOf(input.website)
  const ready = await findReady(domain)
  const email = ready
    ? fill(ready.before && ready.after ? emails.ready : emails.readyPlain, { NAME: ready.name, OFFER: `${origin}/?${new URLSearchParams({ site: ready.site, name: ready.name })}`, BEFORE: ready.before ?? "", AFTER: ready.after ?? "" })
    : fill(emails.received, { THEIRS: theirs(domain) })

  const response = await fetch(`https://api.mailgun.net/v3/${DOMAIN}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`api:${env.MAILGUN_SENDING_KEY}`)}` },
    body: new URLSearchParams({ from: FROM, to: input.email, "h:Reply-To": REPLY_TO, ...email, "o:tag": ready ? "homepage-ready" : "homepage-received", "o:tracking": "no" }),
  })
  if (!response.ok) throw new Error(`Mailgun answered ${response.status}: ${(await response.text()).slice(0, 200)}`)
  return { sent: true }
}
