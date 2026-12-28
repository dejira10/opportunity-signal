/**
 * Writes the email GetRanked gets for each homepage request (`previewRequest`), with its subject.
 *
 *   bun run email       write it, from the sites in `prebuilt` (src/data/sales.ts)
 *   heysegment sites submissions email template push previewRequest
 *
 * A request from a website in `prebuilt` says so and links to the finished one, so run both again
 * whenever that list changes. The reply buttons open a written answer: nothing is sent by itself.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { domainOf, previewUrl, salesLink } from "@/lib/link";
import { prebuilt, sales } from "@/data/sales";

const ORIGIN = "https://site-wegej60rndpx.routemysite.com";
/** The logo for dark backgrounds as a PNG on black: Outlook does not show WebP. */
const LOGO = "https://assets.heysegment.com/site-assets/RQ7YYCWQ61M6.png";

const INK = "#131313";
const ORANGE = "#e76701";
const LINK = "#a34a00";
const GREY = "#474747";
const LINE = "#dcdcde";
const SAND = "#fff4e6";
const FONT = "font-family:Arial,Helvetica,sans-serif;";

const html = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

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

const button = (href: string, text: string, main: boolean): string => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px;"><tr><td align="center" bgcolor="${main ? ORANGE : "#ffffff"}" style="border-radius:8px;border:2px solid ${main ? ORANGE : INK};"><a href="${href}" style="display:block;padding:14px 18px;${FONT}font-size:16px;line-height:1.3;font-weight:700;color:${INK};text-decoration:none;">${text}</a></td></tr></table>`;

const row = (label: string, value: string): string => `<tr><td style="padding:16px 0;border-top:1px solid ${LINE};${FONT}"><div style="font-size:13px;line-height:1.4;color:${GREY};margin:0 0 4px;">${label}</div><div style="font-size:17px;line-height:1.45;font-weight:700;color:${INK};word-break:break-word;">${value}</div></td></tr>`;

const link = (href: string, text: string): string => `<a href="${href}" style="color:${LINK};text-decoration:underline;">${text}</a>`;

const page = `${domain}${ready}${due}<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Homepage request from {{ domain }}</title></head>
<body style="margin:0;padding:0;background:#f1f1f2;">
<div style="display:none;max-height:0;overflow:hidden;">{% if home != "" %}This one is already built. Send them their link.{% else %}Needs building. Due {{ due }}.{% endif %}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f1f1f2">
<tr><td align="center" style="padding:28px 12px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td bgcolor="${INK}" align="left" style="padding:24px 28px;border-radius:12px 12px 0 0;border-bottom:5px solid ${ORANGE};"><img src="${LOGO}" width="170" height="62" alt="${sales.brand}" style="display:block;border:0;width:170px;height:62px;${FONT}font-size:20px;font-weight:700;color:#ffffff;"></td></tr>
    <tr><td bgcolor="#ffffff" style="padding:30px 28px 22px;border-radius:0 0 12px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${FONT}">
          <h1 style="margin:0 0 10px;font-size:28px;line-height:1.2;font-weight:700;color:${INK};">{% if home != "" %}This homepage is already built{% else %}New homepage request{% endif %}</h1>
          <p style="margin:0 0 22px;font-size:16px;line-height:1.55;color:${GREY};">{% if home != "" %}{{ name }} asked to see their new homepage, and it's finished. They saw it on the page, but they don't have the link in their inbox yet.{% else %}A business wants to see their new homepage. It isn't on your finished list, so it needs building.{% endif %}</p>
        </td></tr>
        <tr><td bgcolor="${SAND}" style="padding:16px 18px;border-radius:8px;${FONT}font-size:16px;line-height:1.5;color:${INK};">{% if home != "" %}<strong>Next step:</strong> send them their link.{% else %}<strong>Due {{ due }}.</strong> The sales page promises 5 business days.{% endif %}</td></tr>
        <tr><td style="padding:22px 0 10px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${row("Their website now", `<a href="{{ address | safe_url }}" style="color:${LINK};text-decoration:underline;">{{ domain }}</a>`)}
          ${row("Their email", link("mailto:{{ entry.email }}", "{{ entry.email }}"))}
          {% if home != "" %}${row("Their new website", link("{{ home | safe_url }}", "Open the new site"))}{% endif %}
        </table></td></tr>
        <tr><td>
          {% if home != "" %}${button("mailto:{{ entry.email }}?{{ mail }}", "Email them their link", true)}${button("{{ offer | safe_url }}", "See what they saw", false)}{% else %}${button(`mailto:{{ entry.email }}?${receivedMail}`, "Tell them you got it", true)}${button("{{ address | safe_url }}", "Look at their website", false)}{% endif %}
          <p style="margin:4px 0 0;${FONT}font-size:14px;line-height:1.5;color:${GREY};">The orange button opens an email that's already written. You can change it before you send it.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>
`;

/** A subject may have 300 characters at most, so the finished sites can't be named in it: the line after it says so. */
const subject = `New homepage request: {{ entry.website | downcase | remove_first: "https://" | remove_first: "http://" | remove_first: "www." | split: "/" | first }}`;

const folder = new URL("../.heysegment/emails/", import.meta.url);
mkdirSync(folder, { recursive: true });
writeFileSync(new URL("previewRequest.liquid", folder), page);
writeFileSync(new URL("previewRequest.subject.liquid", folder), subject);
console.log(`Wrote the email. Sites it knows are finished: ${prebuilt.length}.`);
