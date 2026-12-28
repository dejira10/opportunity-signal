/** What every GetRanked email is made of. Tables and inline styles, because that is what email apps can show. */
import { sales } from "@/data/sales";

export const ORIGIN = "https://site-wegej60rndpx.routemysite.com";
/** The logo for dark backgrounds as a PNG on black: Outlook does not show WebP. */
const LOGO = "https://assets.heysegment.com/site-assets/RQ7YYCWQ61M6.png";

const INK = "#131313";
const ORANGE = "#e76701";
const LINK = "#a34a00";
const GREY = "#474747";
const LINE = "#dcdcde";
const SAND = "#fff4e6";
const FONT = "font-family:Arial,Helvetica,sans-serif;";

export const html = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const heading = (text: string): string => `<h1 style="margin:0 0 10px;${FONT}font-size:28px;line-height:1.2;font-weight:700;color:${INK};">${text}</h1>`;

export const text = (content: string): string => `<p style="margin:0 0 20px;${FONT}font-size:16px;line-height:1.55;color:${GREY};">${content}</p>`;

export const small = (content: string): string => `<p style="margin:4px 0 0;${FONT}font-size:14px;line-height:1.5;color:${GREY};">${content}</p>`;

export const box = (content: string): string => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;"><tr><td bgcolor="${SAND}" style="padding:16px 18px;border-radius:8px;${FONT}font-size:16px;line-height:1.5;color:${INK};">${content}</td></tr></table>`;

export const rows = (content: string): string => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px;">${content}</table>`;

export const row = (label: string, value: string): string => `<tr><td style="padding:16px 0;border-top:1px solid ${LINE};${FONT}"><div style="font-size:13px;line-height:1.4;color:${GREY};margin:0 0 4px;">${label}</div><div style="font-size:17px;line-height:1.45;font-weight:700;color:${INK};word-break:break-word;">${value}</div></td></tr>`;

export const link = (href: string, label: string): string => `<a href="${href}" style="color:${LINK};text-decoration:underline;">${label}</a>`;

export const button = (href: string, label: string, main = true): string => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px;"><tr><td align="center" bgcolor="${main ? ORANGE : "#ffffff"}" style="border-radius:8px;border:2px solid ${main ? ORANGE : INK};"><a href="${href}" style="display:block;padding:14px 18px;${FONT}font-size:16px;line-height:1.3;font-weight:700;color:${INK};text-decoration:none;">${label}</a></td></tr></table>`;

export const label = (content: string): string => `<p style="margin:0 0 8px;${FONT}font-size:16px;line-height:1.4;font-weight:700;color:${INK};">${content}</p>`;

/** A picture 544 wide that opens `href`. */
export const picture = (href: string, src: string, alt: string): string => `<a href="${href}" style="display:block;margin:0 0 20px;text-decoration:none;"><img src="${src}" width="544" alt="${alt}" style="display:block;box-sizing:border-box;width:100%;max-width:544px;height:auto;border:2px solid ${LINE};border-radius:8px;${FONT}font-size:16px;color:${LINK};"></a>`;

/** The whole email: the logo, the content and an optional line under it. `first` is what an inbox shows after the subject. */
export const page = ({ title, first, content, under }: { title: string; first: string; content: string; under?: string }): string => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f1f1f2;">
<div style="display:none;max-height:0;overflow:hidden;">${first}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f1f1f2">
<tr><td align="center" style="padding:28px 12px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td bgcolor="${INK}" align="left" style="padding:24px 28px;border-radius:12px 12px 0 0;border-bottom:5px solid ${ORANGE};"><img src="${LOGO}" width="170" height="62" alt="${sales.brand}" style="display:block;border:0;width:170px;height:62px;${FONT}font-size:20px;font-weight:700;color:#ffffff;"></td></tr>
    <tr><td bgcolor="#ffffff" style="padding:30px 28px 26px;border-radius:0 0 12px 12px;">${content}</td></tr>
    ${under ? `<tr><td align="center" style="padding:20px 20px 24px;${FONT}font-size:13px;line-height:1.55;color:#5c5c5e;">${under}</td></tr>` : ""}
  </table>
</td></tr>
</table>
</body>
</html>
`;
