/**
 * Everything the site says about Elkins Construction, in one place.
 *
 * Sources: their own website (elkinsconstructioncompany.com: services, story,
 * credentials, towns, brands), their Google profile (name, address, phone,
 * hours, rating, reviews) read on December 24, 2026.
 */
import type { SiteSeo } from "@/lib/seo";
import { COST_PAGE, costOf, rangeText, times } from "@/data/costs";
import { photos } from "@/data/photos";

export { beforeAfter, photos, work } from "@/data/photos";

const phone = "(251) 634-9122";
// The averages in the home page questions come from costs.ts, so they always match the cost page.
const vinylRange = costOf("vinyl-siding").medium.range;
const fiberRange = costOf("fiber-cement-siding").medium.range;
const costLink = { label: "See average costs for every service", href: COST_PAGE };

interface Faq {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}
export const SINCE = 1978;
export const IN_MOBILE_SINCE = 1980;

export interface Service {
  /** The answer it sets in the quiz: must be one of the quizLead options. */
  quiz: QuizService;
  name: string;
  slug: string;
  icon: string;
  subtitle: string;
  text: string;
  chips: string[];
  photo: { src: string; alt: string; width: number; height: number };
}

// The quiz's answers. They are the options of the quizLead submission, word for word.
export const QUIZ_SERVICES = [
  "Vinyl siding",
  "Fiber cement siding",
  "Replacement windows",
  "Soffit, fascia and trim",
  "Seamless gutters",
  "Screen or sun room",
  "Hurricane protection",
  "Decks and porches",
  "Something else",
] as const;
export type QuizService = (typeof QUIZ_SERVICES)[number];

export const QUIZ_PROPERTIES = ["My home", "Rental or beach house", "New build", "Business or commercial"] as const;
export const QUIZ_TIMINGS = ["As soon as possible", "In the next month or two", "Later on this year", "Just planning ahead"] as const;
export const QUIZ_TOWNS = [
  "Mobile",
  "Spanish Fort",
  "Daphne",
  "Fairhope",
  "Gulf Shores",
  "Elsewhere in Baldwin County",
  "Mississippi",
  "Somewhere else",
] as const;
export type QuizTown = (typeof QUIZ_TOWNS)[number];

const services: Service[] = [
  {
    quiz: "Vinyl siding",
    name: "Vinyl Siding",
    slug: "vinyl-siding",
    icon: "siding",
    subtitle: "where this company started",
    text: "New siding for older homes and new builds, in the color and profile you pick. No scraping and no painting after that.",
    chips: ["Older homes", "New builds", "Board and batten", "Shutters"],
    photo: photos.vinylSiding,
  },
  {
    quiz: "Fiber cement siding",
    name: "Fiber Cement Siding",
    slug: "fiber-cement-siding",
    icon: "boards",
    subtitle: "the painted wood look",
    text: "Boards made from cement, sand and wood fiber. You get the shape and shadow of real wood without the rot.",
    chips: ["James Hardie", "Board and batten", "Trim boards"],
    photo: photos.fiberCement,
  },
  {
    quiz: "Replacement windows",
    name: "Replacement Windows",
    slug: "replacement-windows",
    icon: "window",
    subtitle: "less draft, less noise",
    text: "Vinyl and aluminum windows for houses that need new ones and houses still going up. Set by trained installers.",
    chips: ["Vinyl windows", "Aluminum windows", "New construction"],
    photo: photos.windows,
  },
  {
    quiz: "Soffit, fascia and trim",
    name: "Soffit, Fascia and Trim",
    slug: "soffit-fascia-trim",
    icon: "roof",
    subtitle: "the edges that rot first",
    text: "Soffit is the underside of your roof edge. Fascia is the board behind the gutter. We cover both, so nothing is left to paint.",
    chips: ["Soffit", "Fascia", "Decorative trim"],
    photo: photos.soffit,
  },
  {
    quiz: "Seamless gutters",
    name: "Seamless Gutters",
    slug: "seamless-gutters",
    icon: "gutter",
    subtitle: "made to match your trim",
    text: "Six inch gutters with no joints along the run, in colors to match almost any trim. Add leaf protection and stay off the ladder.",
    chips: ["6 inch gutters", "Color matched", "Leaf protection"],
    photo: photos.gutters,
  },
  {
    quiz: "Screen or sun room",
    name: "Screen Rooms and Sun Rooms",
    slug: "screen-rooms",
    icon: "screen",
    subtitle: "the breeze without the bugs",
    text: "Custom made screen rooms and glass enclosures, built to fit the porch or patio you already have.",
    chips: ["Screen rooms", "Sun rooms", "Glass enclosures"],
    photo: photos.screenRoom,
  },
  {
    quiz: "Hurricane protection",
    name: "Hurricane Protection",
    slug: "hurricane-protection",
    icon: "storm",
    subtitle: "ready before the season is",
    text: "Storm protection made for the openings in your house. Get measured in calm weather, not the week a storm is in the Gulf.",
    chips: ["Fabric shields", "Windows", "Doors"],
    photo: photos.hurricane,
  },
  {
    quiz: "Decks and porches",
    name: "Decks, Columns and Patio Covers",
    slug: "decks-porches",
    icon: "deck",
    subtitle: "the porch, finished right",
    text: "Synthetic decking in six colors, vinyl and aluminum columns and handrails, and patio covers for real shade.",
    chips: ["Synthetic decking", "Columns", "Handrails", "Patio covers"],
    photo: photos.porch,
  },
];

/** The towns their own site names, grouped the way people here talk about them. */
const areaGroups: { name: string; icon: string; towns: { label: string; quiz: QuizTown }[] }[] = [
  {
    name: "Mobile and west",
    icon: "home",
    towns: [
      { label: "Mobile", quiz: "Mobile" },
      { label: "Mississippi", quiz: "Mississippi" },
    ],
  },
  {
    name: "The Eastern Shore",
    icon: "wave",
    towns: [
      { label: "Spanish Fort", quiz: "Spanish Fort" },
      { label: "Daphne", quiz: "Daphne" },
      { label: "Fairhope", quiz: "Fairhope" },
    ],
  },
  {
    name: "Down to the Gulf",
    icon: "sun",
    towns: [
      { label: "Gulf Shores", quiz: "Gulf Shores" },
      { label: "All of Baldwin County", quiz: "Elsewhere in Baldwin County" },
    ],
  },
];

const reviews = {
  rating: 4.3,
  total: 12,
  url: "https://www.google.com/maps/search/?api=1&query=Elkins%20Construction%20Co&query_place_id=ChIJg2UiDbazm4gR6-bZDwbiC4Y",
  /** Real Google reviews, word for word. */
  items: [
    { name: "Joey “JM” H SalaJM", initials: "JS", rating: 5, text: "They do good work. We have used them multiple times and always satisfied..." },
    { name: "Dwain Henderson", initials: "DH", rating: 5, text: "They are very good at what they do very professional" },
    { name: "Monika Askew", initials: "MA", rating: 5, text: "They did a beautiful professional job." },
    { name: "Leigh Anne Matthews", initials: "LM", rating: 5, text: "Great work" },
    { name: "Timothy Jones", initials: "TJ", rating: 4, text: "Great service" },
  ],
};

const seo: SiteSeo = {
  title: "Siding Contractor in Mobile, AL | Elkins Construction Co",
  siteName: "Elkins Construction Co",
  description:
    "Family owned siding contractor in Mobile, AL since 1980. Vinyl and fiber cement siding, windows, gutters and screen rooms. Licensed, insured, free estimates.",
  image: photos.oakStreet.src,
  imageAlt: photos.oakStreet.alt,
  icon: "https://assets.heysegment.com/site-assets/DCEYTJHRJHAK.svg",
  locale: "en_US",
  twitter: null,
  geo: { latitude: 30.6481031, longitude: -88.2254039 },
};

export const business = {
  name: "Elkins Construction Co",
  legalName: "Elkins Construction Company, Inc.",
  tagline: "Siding, windows, gutters and screen rooms for Gulf Coast homes. Family owned, and in Mobile since 1980.",
  phone,
  email: "chuck@elkinsconstructioncompany.com",
  address: {
    street: "2098 Schillinger Rd S #6",
    city: "Mobile",
    state: "AL",
    zip: "36695",
    full: "2098 Schillinger Rd S #6, Mobile, AL 36695",
  },
  hours: { days: "Open every day", time: "7 AM to 7 PM", opens: "07:00", closes: "19:00" },
  ctaLabel: "Instant Quote",
  seo,
  services,
  areaGroups,
  serviceAreas: ["Mobile", "Spanish Fort", "Daphne", "Fairhope", "Gulf Shores", "Baldwin County", "Mississippi"],
  facebook: "https://www.facebook.com/ElkinsConstructionCompany/",
  reviews,

  heroTrust: ["In Mobile since 1980", "Licensed, insured and bonded", "Free estimates"],

  /** Brands on their own product page. */
  brands: ["CertainTeed", "Heartland", "Royal Building Products", "Variform", "Structall", "Moultrie"],

  steps: [
    { title: "Tell us the job", text: "Answer a few quick taps here or call. It takes about 30 seconds.", icon: "clipboard" },
    { title: "We come measure", text: "We look at the walls, windows or porch and give you a free estimate.", icon: "ruler" },
    { title: "You pick the look", text: "Choose the material, profile and color that suit the house.", icon: "swatch" },
    { title: "We put it up", text: "Trained installers do the work, and most of what we install carries a lifetime warranty.", icon: "wrench" },
  ],

  who: [
    { title: "Homeowners", text: "One wall or the whole house. We take on small jobs and big ones.", icon: "home" },
    { title: "Older wood homes", text: "Tired of scraping and painting every few years? Cover it once.", icon: "boards" },
    { title: "Home builders", text: "Siding, soffit and new construction windows for houses going up.", icon: "blueprint" },
    { title: "Remodelers", text: "Need the outside handled on your project? Hand us that part.", icon: "wrench" },
    { title: "Hotels and larger buildings", text: "Our own job photos include hotels and three story buildings, not just houses.", icon: "building" },
  ],

  // From Google's "People also ask" for siding searches in Mobile.
  faqs: [
    {
      question: "How much should a siding job cost?",
      answer:
        `On average, vinyl siding runs ${rangeText(vinylRange)} per square foot of wall and fiber cement runs ${rangeText(fiberRange)}, installed. Those are national averages, not our prices. We measure your house and give you your own number for free.`,
      link: costLink,
    },
    {
      question: "How much does it cost to put siding on a 1,500 or 2,000 square foot house?",
      answer:
        `At average prices, vinyl comes to about ${rangeText(times(vinylRange, 1200))} on a 1,500 square foot house and ${rangeText(times(vinylRange, 1700))} on a 2,000 square foot house. Siding is priced by wall area, so a two story house with gables takes more. Those are national averages, not our prices.`,
      link: costLink,
    },
    {
      question: "How much wind can vinyl siding handle?",
      answer:
        "Vinyl siding is commonly rated for winds of about 110 miles an hour, and heavier panels go higher. That rating only holds when the panels are nailed the way the maker says, so who installs it matters as much as what you buy.",
    },
    {
      question: "What is the best siding for high winds?",
      answer:
        "Fiber cement and thicker vinyl both do well on the coast when they are installed right. Fiber cement is heavier and stiffer. Vinyl costs less to live with because you never paint it. We put up both and can show you each one.",
    },
    {
      question: "Is new siding covered by a warranty?",
      answer: "Yes. Most of the products we install carry a lifetime warranty. Ask us which ones when we come out to measure.",
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes. Elkins Construction is licensed, insured and bonded. The company has been family owned since 1978.",
    },
    {
      question: "Do you work across the bay in Baldwin County?",
      answer:
        "Yes. Our office is on Schillinger Road in Mobile, and we work in Spanish Fort, Daphne, Fairhope and Gulf Shores, plus the rest of Baldwin County and over into Mississippi.",
    },
  ] as Faq[],
};
