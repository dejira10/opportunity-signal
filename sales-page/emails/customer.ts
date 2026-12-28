/** The emails a business gets after asking for its homepage: its finished one, or that we are making it. */
import { domainOf } from "@/lib/link";
import { sales } from "@/data/sales";
import { ORIGIN, box, button, heading, html, page, picture, row, rows, small, text } from "./parts";

export type Email = { subject: string; html: string; text: string };

const UNDER = `${sales.brand}<br>You're getting this because this email address was entered on our website to see a new homepage. If that wasn't you, you can ignore it.`;
const UNDER_TEXT = `${sales.brand}\nYou're getting this because this email address was entered on our website to see a new homepage. If that wasn't you, you can ignore it.`;

/** `offer` is the sales link that opens on their before and after; `image` is a picture of the new homepage. */
export const readyEmail = ({ name, offer, image }: { name: string; offer: string; image?: string }): Email => ({
  subject: "Your new homepage is ready",
  html: page({
    title: "Your new homepage is ready",
    first: `Here's the new homepage we made for ${html(name)}.`,
    content: [
      heading("Your new homepage is ready"),
      text(`You asked to see a new homepage for ${html(name)}. Here it is, with your logo, colors and services.`),
      image ? picture(html(offer), image, `The new homepage for ${html(name)}`) : "",
      button(html(offer), "See your new homepage"),
      text("You can click through it and compare it with the one you have now."),
      box("<strong>Your current website hasn't changed.</strong> This is a preview for you to look at."),
      small("Have a question or want something changed? Just reply to this email."),
    ].join("\n"),
    under: UNDER,
  }),
  text: `Your new homepage is ready\n\nYou asked to see a new homepage for ${name}. Here it is, with your logo, colors and services:\n\n${offer}\n\nYour current website hasn't changed. This is a preview for you to look at.\n\nHave a question or want something changed? Just reply to this email.\n\n${UNDER_TEXT}\n`,
});

/** Only a real web address is repeated back: the box takes any text, and this email must not carry it on. */
const theirs = (website: string): string => {
  const domain = domainOf(website);
  return domain.length <= 80 && /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(domain) ? domain : "your website";
};

export const receivedEmail = ({ website }: { website: string }): Email => ({
  subject: "We got your homepage request",
  html: page({
    title: "We got your homepage request",
    first: "Your before and after will arrive within 5 business days.",
    content: [
      heading("We got your request"),
      text(`Thanks for sending us ${theirs(website)}. We'll use it to make your new homepage.`),
      box("<strong>Your before and after will arrive within 5 business days.</strong> If this week is full, we'll email you to let you know."),
      rows([row("First", "We look at the website you have now"), row("Next", "We make a homepage with your logo, colors and services"), row("Then", "We email you the before and after")].join("")),
      button(ORIGIN, "See sample homepages"),
      small("Have photos of your work or a logo you want us to use? Just reply to this email and attach them."),
    ].join("\n"),
    under: UNDER,
  }),
  text: `We got your request\n\nThanks for sending us ${theirs(website)}. We'll use it to make your new homepage.\n\nYour before and after will arrive within 5 business days. If this week is full, we'll email you to let you know.\n\nHave photos of your work or a logo you want us to use? Just reply to this email and attach them.\n\n${UNDER_TEXT}\n`,
});
