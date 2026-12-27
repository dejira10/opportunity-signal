/**
 * Everything the sales page says about the offer. Change it here and push once:
 * every link already sent to a business shows the new version.
 *
 * What changes per business is in the link, not here:
 *   /?site=<the preview site's id>&name=<the business>
 */
const asset = (file: string): string => `https://assets.heysegment.com/site-assets/${file}`;

export const sales = {
  brand: "GetRanked Marketing",
  logo: { src: asset("B18MM6FG57Z5.webp"), width: 720, height: 263 },

  /** Where "Get my website" goes: a Stripe Payment Link. Empty = not connected yet. */
  paymentLink: "",
  /** Where "Book a call" goes: a Calendly, Cal.com or calendar booking link. Empty = not connected yet. */
  bookingLink: "",

  price: "$997",
  withVisualizer: "$199",
  websiteOnly: "$99",

  /** Add 1 to `sold` after each sale. The page closes the price by itself at `spots` or at `ends`. */
  offer: { spots: 20, sold: 0, ends: "2027-02-01T00:00:00-06:00", endsText: "January 31", askBy: "January 22" },

  /** Preview sites live at https://site-<id>.<previewHost>. Only that host can be shown on the page. */
  previewHost: "routemysite.com",
};

export const before = asset("GDYEEE3FN1WX.webp");
export const sample = asset("HW5JQZJ3S0MD.webp");

/** The sidings in the demo. The first is the one the page opens on. */
export const sidings = [
  { key: "navy", name: "Deep blue lap", src: asset("JQS6FG9W4F6J.webp"), windows: "White double-hung" },
  { key: "red", name: "Barn red lap", src: asset("T51J46GCFN28.webp"), windows: "White double-hung" },
  { key: "sage", name: "Sage lap", src: asset("9WM5MVNTAWHE.webp"), windows: "White double-hung" },
  { key: "white", name: "White board and batten", src: asset("62Q9FSQ51Z36.webp"), windows: "Black double-hung" },
] as const;

export const visit = [
  { name: "They upload a photo", note: "A daylight phone photo of the front of the house works best." },
  { name: "They try your products", note: "Only the siding, windows and colors you sell, under your logo." },
  { name: "They ask you for a price", note: "They leave their name, email and town so you can follow up." },
  { name: "You get the whole picture", note: "The email shows their house today, what they chose and how to reach them." },
];

export const included = [
  "Up to 5 pages, written for you",
  "Your logo, colors and job photos",
  "Works on phones and computers",
  "Visualizer with up to 12 siding or window options you sell",
  "Price requests sent straight to your email",
];

export const plans = [
  { name: "Website and visualizer", price: sales.withVisualizer, items: ["Hosting, security and upkeep", "The visualizer, up to 300 pictures a month", "We change your products and colors when you ask"] },
  { name: "Website only", price: sales.websiteOnly, items: ["Hosting, security and upkeep", "We take the visualizer off your site"] },
];

export const places = [
  { place: "1 to 10", start: "Within 1 week of buying", live: "4 weeks after you buy" },
  { place: "11 to 20", start: "Within 3 weeks of buying", live: "6 weeks after you buy" },
];

/** `when` ties a question to the offer being open. */
export const questions: { q: string; a: string; when?: "open" }[] = [
  { q: "I already have a website. What happens to it?", a: "It stays up until yours is ready. You keep your web address, and we switch it over when you approve the new site." },
  { q: `What happens to the price after ${sales.offer.endsText}?`, a: `It goes up. If ${sales.offer.spots} companies buy before then, it goes up that day. If you buy at ${sales.price}, that's all you pay for the website itself.`, when: "open" },
  { q: "What if I don't keep the visualizer?", a: `Pick the ${sales.websiteOnly} plan before day 60. We take the visualizer off and the rest of your website stays the same.` },
  { q: "How real do the pictures look?", a: "Close to the demo above for a clear daylight photo. They're previews, so each one says it isn't a quote or an exact color match." },
  { q: "Who gets the homeowner's details?", a: "Only you and the services that run the tool. We don't sell or share leads. Uploaded photos are deleted after 30 days." },
  { q: "What do you need from me?", a: "Your logo, photos of your work, a list of the products and colors you sell, and access to your web address." },
  { q: "Do I have to get on a call?", a: "No. You can buy here, and we answer questions by email or video. If you would rather talk first, you can book a call." },
];
