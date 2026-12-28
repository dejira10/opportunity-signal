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
  /** Hosting and upkeep, from day 61. */
  monthly: "$99",

  /** Add 1 to `sold` after each sale. The page closes the price by itself at `spots` or at `ends`. */
  offer: { spots: 20, sold: 0, ends: "2027-02-01T00:00:00-06:00", endsText: "January 31", askBy: "January 22" },

  /** Preview sites live at https://site-<id>.<previewHost>. Only that host can be shown on the page. */
  previewHost: "routemysite.com",
};

/** The sample in "See it before you buy" when the page is opened without a business's link: a picture of a real site, and its address. */
export const sampleSite = { url: "https://ed2jd1gmkbyg.routemysite.com/", image: asset("V1QCRNY2KQHB.webp"), name: "pool removal in Mobile, AL" };

/**
 * Websites already built, by the business's current web address. When someone types that address into
 * "Show me my homepage", the page opens their finished one. Add a line for each new one, then push.
 * The list itself is never on the page (see src/pages/ready). `before` and `after` are pictures of the website they have now and
 * the new one, as 1280 by 853 JPEGs: their link and their email show both. Leave both out and the link shows the new one live.
 */
export const prebuilt: { website: string; site: string; name: string; before?: string; after?: string }[] = [{ website: "westknoxwindowsandsiding.com", site: "0jqc9c6m0bs6", name: "West Knox Windows and Siding", before: asset("J8YN3VEGVC4X.jpg"), after: asset("ZQA1D1V64MV2.jpg") }];

/**
 * The sample websites, shown when the page is opened without a business's link. The first is the one it
 * opens on. `job` and `detail` are what that customer tapped, for the sample email.
 */
export const trades = [
  { key: "plumbing", name: "Plumbing", before: asset("SGV8DR3ZT1KZ.webp"), after: asset("CZ6CFWR93CME.webp"), job: "Fix a leak", detail: "Under the kitchen sink", when: "Today" },
  { key: "landscaping", name: "Lawn care", before: asset("19RMR0GSYQT4.webp"), after: asset("HXFF7QBWWSE4.webp"), job: "Weekly mowing", detail: "Front and back yard", when: "Starting next week" },
  { key: "cleaning", name: "Cleaning", before: asset("TB8PWSNEWDRF.webp"), after: asset("5JN0R8Y0KJXJ.webp"), job: "Deep cleaning", detail: "3 bedrooms, 2 baths", when: "This Friday" },
  { key: "detailing", name: "Auto detailing", before: asset("QQ2KQGJS3QWX.webp"), after: asset("V4CRFGS0S0X1.webp"), job: "Full detail", detail: "SUV or truck", when: "This weekend" },
] as const;

export const visit = [
  { name: "They see what you do", note: "Your services in plain words, with photos of your work." },
  { name: "They see what it costs", note: "Average price ranges for each service, or your own prices if you give us them." },
  { name: "They ask you for a quote", note: "One question at a time, mostly taps. Their name and number come last." },
  { name: "You get the request", note: "The email shows what they need, when they need it and how to reach them." },
];

export const included = [
  "Up to 5 pages, written for you",
  "Your logo, colors and job photos",
  "Works on phones and computers",
  "A cost page with price ranges for your services",
  "A quick quote form your customers tap through",
  "Quote requests sent straight to your email",
];

export const monthlyItems = ["Hosting, security and upkeep", "Cancel any time", "The website is yours, so if you leave we send you its files"];

/** What one job is worth, for "how many jobs pay for it". */
export const jobValues = [100, 250, 500, 1000];

export const places = [
  { place: "1 to 10", start: "Within 1 week of buying", live: "4 weeks after you buy" },
  { place: "11 to 20", start: "Within 3 weeks of buying", live: "6 weeks after you buy" },
];

/** `when` ties a question to the offer being open. */
export const questions: { q: string; a: string; when?: "open" }[] = [
  { q: "I already have a website. What happens to it?", a: "It stays up until yours is ready. You keep your web address, and we switch it over when you approve the new site." },
  { q: `What happens to the price after ${sales.offer.endsText}?`, a: `It goes up. If ${sales.offer.spots} businesses buy before then, it goes up that day. If you buy at ${sales.price}, that's all you pay for the website itself.`, when: "open" },
  { q: "What kinds of businesses do you build for?", a: "Local service businesses of any kind. Plumbers, roofers, electricians, landscapers, cleaners, detailers, movers and pest control are a few. If you go to your customers or they come to you for a service, we can build it." },
  { q: "What happens after 60 days?", a: `Keeping your website online costs ${sales.monthly} a month. We email you before day 60, and nothing is charged until you say yes.` },
  { q: "Who gets my customers' details?", a: "Only you and the services that run your website. We don't sell or share leads." },
  { q: "What do you need from me?", a: "Your logo, photos of your work, a list of your services and the towns you serve, and access to your web address." },
  { q: "Do I have to get on a call?", a: "No. You can buy here, and we answer questions by email or video. If you would rather talk first, you can book a call." },
];
