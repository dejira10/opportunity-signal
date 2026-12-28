/**
 * Writes the email GetRanked gets for each homepage request (`previewRequest`), with its subject.
 *
 *   bun run email       write it, from the sites in `prebuilt` (src/data/sales.ts), and emailHomepage's copy of the customer emails
 *   heysegment sites submissions email template push previewRequest
 *
 * A request from a website in `prebuilt` says so and links to the finished one, so run both again
 * whenever that list changes. The reply buttons open a written answer: nothing is sent by itself.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { domainOf, previewUrl, salesLink } from "@/lib/link";
import { prebuilt, sales } from "@/data/sales";
import { readyEmail, receivedEmail } from "./customer";
import { ORIGIN, box, button, heading, html, link, page, row, rows, small, text } from "./parts";

/** The web address as `domainOf` reads it, for Liquid, and one that opens: people leave out the https://. */
const domain = `{% assign domain = entry.website | downcase | strip | remove_first: "https://" | remove_first: "http://" | split: "/" | first | split: "?" | first | split: "#" | first | split: ":" | first %}{% assign start = domain | slice: 0, 4 %}{% if start == "www." %}{% assign domain = domain | remove_first: "www." %}{% endif %}{% assign address = entry.website | strip %}{% assign scheme = address | downcase | slice: 0, 4 %}{% unless scheme == "http" %}{% assign address = address | prepend: "https://" %}{% endunless %}`;

const ready = `{% assign name = "" %}{% assign home = "" %}{% assign offer = "" %}{% assign mail = "" %}{% case domain %}${prebuilt
  .map(({ website, site, name }) => {
    const offer = salesLink(ORIGIN, site, name);
    const body = `Hi,\n\nThanks for asking to see your new homepage. It's ready. Here's your before and after:\n\n${offer}\n\nHave a question or want something changed? Just reply to this email.\n\n${sales.brand}`;
    const mail = `subject=${encodeURIComponent("Your new homepage is ready")}&body=${encodeURIComponent(body)}`;
    return `{% when "${domainOf(website)}" %}{% assign name = "${name}" %}{% assign home = "${previewUrl(site)}" %}{% assign offer = "${offer}" %}{% assign mail = "${mail}" %}`;
  })
  .join("")}{% endcase %}`;

/** Five business days on: a week from a weekday, the next Friday from a weekend. Counted on Central time, near enough. */
const due = `{% assign at = received_at | date: "%s" | minus: 21600 %}{% assign weekday = at | date: "%u" %}{% assign days = 7 %}{% if weekday == "6" %}{% assign days = 6 %}{% elsif weekday == "7" %}{% assign days = 5 %}{% endif %}{% assign more = days | times: 86400 %}{% assign due = at | plus: more | date: "%A, %B %-d" %}`;

const receivedBody = `Hi,\n\nThanks for asking to see your new homepage. We got your request and we're working on it. We'll email your before and after within 5 business days.\n\nHave photos or a logo you want us to use? Just reply to this email.\n\n${sales.brand}`;
const receivedMail = html(`subject=${encodeURIComponent("We got your homepage request")}&body=${encodeURIComponent(receivedBody)}`);

/** One thing when their homepage is finished, another when it still needs building. */
const either = (finished: string, not: string): string => `{% if home != "" %}${finished}{% else %}${not}{% endif %}`;

const email = `${domain}${ready}${due}${page({
  title: "Homepage request from {{ domain }}",
  first: either("This one is already built. Send them their link.", "Needs building. Due {{ due }}."),
  content: [
    heading(either("This homepage is already built", "New homepage request")),
    text(either("{{ name }} asked to see their new homepage, and it's finished.", "A business wants to see their new homepage. It isn't on your finished list, so it needs building.")),
    box(either("<strong>Next step:</strong> send them their link.", "<strong>Due {{ due }}.</strong> The sales page promises 5 business days.")),
    rows([row("Their website now", link("{{ address | safe_url }}", "{{ domain }}")), row("Their email", link("mailto:{{ entry.email }}", "{{ entry.email }}")), either(row("Their new website", link("{{ home | safe_url }}", "Open the new site")), "")].join("")),
    either(
      button("mailto:{{ entry.email }}?{{ mail }}", "Email them their link") + button("{{ offer | safe_url }}", "See what they saw", false),
      button(`mailto:{{ entry.email }}?${receivedMail}`, "Tell them you got it") + button("{{ address | safe_url }}", "Look at their website", false),
    ),
    small("The orange button opens an email that's already written. You can change it before you send it."),
  ].join("\n"),
})}`;

/** A subject may have 300 characters at most, so the finished sites can't be named in it: the line after it says so. */
const subject = `New homepage request: {{ entry.website | downcase | remove_first: "https://" | remove_first: "http://" | remove_first: "www." | split: "/" | first }}`;

const folder = new URL("../.heysegment/emails/", import.meta.url);
mkdirSync(folder, { recursive: true });
writeFileSync(new URL("previewRequest.liquid", folder), email);
writeFileSync(new URL("previewRequest.subject.liquid", folder), subject);
/** The function that emails the business can't import from the site, so it gets the finished HTML with marks to fill in. */
const marks = { name: "%NAME%", offer: "%OFFER%" };
const mails = { ready: readyEmail({ ...marks, before: "%BEFORE%", after: "%AFTER%" }), readyPlain: readyEmail(marks), received: receivedEmail({ theirs: "%THEIRS%" }) };
writeFileSync(new URL("../.backend-functions/QCVKQ4KTGX8W/src/emails.ts", import.meta.url), `// Written by \`bun run email\` from emails/customer.ts. Do not edit.\nexport const origin = ${JSON.stringify(ORIGIN)}\nexport const emails = ${JSON.stringify(mails, null, 2)}\n`);
console.log(`Wrote the email. Sites it knows are finished: ${prebuilt.length}.`);
