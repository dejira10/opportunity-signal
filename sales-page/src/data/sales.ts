/**
 * Everything the sales page says about the offer. Change it here and push once:
 * every link already sent to a business shows the new version.
 *
 * What changes per business is in the link, not here:
 *   /?site=<the preview site's id>&name=<the business>
 */
export const sales = {
  brand: "Sash & Siding",

  /** Where "Get this website" goes: a Stripe Payment Link. Empty = not connected yet. */
  paymentLink: "",
  /** Where "Book a call" goes: a Calendly, Cal.com or calendar booking link. Empty = not connected yet. */
  bookingLink: "",

  price: "$997",
  hosting: "$99",

  /** Add 1 to `sold` after each sale. The page closes the price by itself at `spots` or at `ends`. */
  offer: { spots: 20, sold: 0, ends: "2027-02-01T00:00:00-06:00", endsText: "January 31" },

  /** Preview sites live at https://site-<id>.<previewHost>. Only that host can be shown in the frame. */
  previewHost: "routemysite.com",
};

export const included = [
  "The homepage you see here, with your changes",
  "Up to 5 pages in all, written for you",
  "Your logo, colors and job photos",
  "Works on phones and computers",
  "Quote requests sent straight to your email",
  "Your first 60 days of hosting",
];

export const steps = [
  { name: "You pay online", note: "Card payment on a secure checkout page. We email you a receipt and your start date." },
  { name: "You tell us what to change", note: "Send your logo, job photos and any wording you want different." },
  { name: "You approve it", note: "We make the changes and send it back. Nothing goes live until you say yes." },
  { name: "It goes live on your address", note: "You keep your current web address, and your old site stays up until we switch." },
];

export const questions = [
  { q: "Is this really my website?", a: "It is a working draft we built from what is already public about your company. Click around in it. If you buy it, we fix anything that is wrong and finish the other pages." },
  { q: "What happens after 60 days?", a: `Hosting, security and upkeep are ${sales.hosting} a month. We email you before day 60, and nothing is charged until you say yes. Cancel any time.` },
  { q: "Do I own it?", a: "Yes. If you leave, we send you the files." },
  { q: "What if I do not want it?", a: "Then you do nothing. You owe us nothing for the draft." },
  { q: "Do I have to get on a call?", a: "No. You can buy it right here. The call is there if you would rather talk first." },
];
