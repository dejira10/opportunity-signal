/**
 * Everything the site says about the business, in one place.
 *
 * Sources: the Google Business Profile (name, address, hours, rating,
 * reviews), westknoxwindowsandsiding.com (services, towns, warranty, the
 * owner's words, project photos and customer notes).
 */
import type { SiteSeo } from "@/lib/seo";

const asset = (file: string): string => `https://assets.heysegment.com/site-assets/${file}`;

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}
const job = (file: string, alt: string): Photo => ({ src: asset(file), alt, width: 1104, height: 684 });

export const photos = {
  hero: { src: asset("HB7GHNE7NWWH.webp"), alt: "", width: 2400, height: 1600 },
  whiteBrick: job("9ZN37APCN1T5.webp", "White brick home in Farragut with new windows and green shutters"),
  blueSiding: job("MBDTJRXG76F4.webp", "Two story home with new light blue vinyl siding and white trim"),
  stoneColumns: job("B79FMHQE1VYX.webp", "Home with brown siding and stacked stone porch columns"),
  gutters: job("HJRQHN4FBE63.webp", "Red brick home with new gutters and white downspouts"),
  creamSiding: job("0W8PQ19MCACA.webp", "Home with cream vinyl siding and a covered front porch"),
  blueShutters: job("W8AAMP7PQVYD.webp", "Red brick home in Knoxville with new windows and blue shutters"),
  deck: job("C2CR1G1C3Q0G.webp", "New raised deck with railing behind a home"),
  fullExterior: job("PCRR134A4Y5F.webp", "Home with new windows, siding and gutters"),
  coveredPorch: job("NJEF5VQYT6X1.webp", "Brick home with new white windows and a covered porch"),
  archedStucco: job("W45QNDV4EZHS.webp", "Stucco home with tall arched replacement windows"),
  redDoor: job("RJE933GP41X7.webp", "Brown brick home with new windows and a red front door"),
  screenRoom: job("2M4KESJBVXCQ.webp", "Screen room built on the back of a home with a shake gable"),
  patioDoor: { src: asset("B062NJ8FGR9C.webp"), alt: "White sliding glass patio door in a bright room", width: 1400, height: 933 },
} satisfies Record<string, Photo>;

export const logo = { src: asset("1S4ZSGR5AHXV.webp"), width: 407, height: 136 };
export const badges = [
  { src: asset("Z21QNW9776TK.webp"), alt: "Certified window installer badge", width: 68, height: 84 },
  { src: asset("5M6BS7HMQXZ0.webp"), alt: "Certified siding installer badge", width: 68, height: 84 },
];

const PLACE = "ChIJLcIxpFs6XIgRBWZQrFtLbcw";

/** Values must match the `service` options of the quizLead submission. */
export type QuizService =
  | "Replacement windows"
  | "Vinyl siding"
  | "Stacked stone"
  | "Patio doors"
  | "Gutters"
  | "Screen room or sunroom"
  | "Deck";

export interface Service {
  slug: string;
  name: string;
  quiz: QuizService;
  icon: string;
  blurb: string;
  /** What "Learn more" shows, from the service pages of the current website. */
  details: { name: string; note: string }[];
  photo: Photo;
}

const services: Service[] = [
  {
    slug: "replacement-windows",
    name: "Replacement windows",
    quiz: "Replacement windows",
    icon: "window",
    blurb: "Every window is made to fit your opening, then put in by a certified crew.",
    details: [
      { name: "Foam filled frames", note: "Vinyl frames with several air pockets inside, packed with foam to hold heat in and cold out." },
      { name: "Easy to clean", note: "Double hung windows tilt in, so you wash both sides from inside your home." },
      { name: "Eight styles", note: "From double hung and sliding to bay, bow and garden windows." },
      { name: "Covered as long as you own them", note: "Labor, glass and service calls are part of the warranty." },
    ],
    photo: photos.coveredPorch,
  },
  {
    slug: "vinyl-siding",
    name: "Vinyl siding",
    quiz: "Vinyl siding",
    icon: "siding",
    blurb: "Straight lap, dutch lap, board and batten, shake and scalloped. We cover the boards under your roof edge too.",
    details: [
      { name: "No more painting", note: "It will not peel, crack or rot like wood, so you never scrape or sand again." },
      { name: "The look of real wood", note: "Cedar grain you can see up close, in many styles and colors." },
      { name: "Color that stays", note: "Fading is covered by our warranty, along with the labor." },
    ],
    photo: photos.creamSiding,
  },
  {
    slug: "stacked-stone",
    name: "Stacked stone",
    quiz: "Stacked stone",
    icon: "stone",
    blurb: "Manufactured stone for columns, porches and the front of your home.",
    details: [
      { name: "As much or as little as you like", note: "Cover the whole home, one wall, or just the columns and porch." },
      { name: "Many styles and colors", note: "Pick a stone that suits the siding or brick you already have." },
      { name: "Easy to live with", note: "It looks like cut stone and needs very little care." },
    ],
    photo: photos.stoneColumns,
  },
  {
    slug: "patio-doors",
    name: "Sliding patio doors",
    quiz: "Patio doors",
    icon: "door",
    blurb: "Glass doors that slide easy and lock tight. Covered by the same warranty as our windows.",
    details: [
      { name: "Smooth to slide", note: "Each panel rolls on brass wheels with steel ball bearings that can be adjusted." },
      { name: "Strong frames", note: "Metal inside the upright pieces adds strength, and deep seals help keep the drafts out." },
      { name: "Built for the view", note: "Slim frames leave more glass. Add a window above the door for even more light." },
    ],
    photo: photos.patioDoor,
  },
  {
    slug: "gutters",
    name: "Gutters and guards",
    quiz: "Gutters",
    icon: "gutter",
    blurb: "Aluminum gutters cut at your home in one long piece, 5 or 6 inches wide. Guards keep the leaves out.",
    details: [
      { name: "No seams along the run", note: "Heavy aluminum, cut on site to the length of your roof." },
      { name: "Hidden hangers", note: "Nothing showing from the ground, and a strong hold in heavy rain." },
      { name: "Guards if you want them", note: "They keep leaves out so the water keeps moving." },
      { name: "Lifetime warranty", note: "Our gutters are covered too." },
    ],
    photo: photos.gutters,
  },
  {
    slug: "screen-rooms",
    name: "Screen rooms and sunrooms",
    quiz: "Screen room or sunroom",
    icon: "room",
    blurb: "Turn a patio or porch into a room you can use, with screens or with glass.",
    details: [
      { name: "Built by hand at your home", note: "We do not put up a kit. Your room is made on site to fit your house." },
      { name: "Three frame colors", note: "Choose white, bronze or clay for your screen room." },
      { name: "A roof if you need one", note: "Our insulated roof is 3 inches thick and has a lifetime warranty." },
      { name: "Sunrooms for all year", note: "Add outlets, a ceiling fan, heating and cooling." },
    ],
    photo: photos.screenRoom,
  },
  {
    slug: "decks",
    name: "Decks",
    quiz: "Deck",
    icon: "deck",
    blurb: "The old deck comes out and a solid new one goes in, with rails and steps.",
    details: [
      { name: "Out with the old", note: "We take the worn deck down before the new one goes up." },
      { name: "Rails and steps", note: "Both are part of the build, so your deck is ready to use." },
      { name: "One exact price", note: "John measures at your home and writes the price down before any work starts." },
    ],
    photo: photos.deck,
  },
];

/** The window styles they sell, each with the plain meaning beside it. */
export const windowStyles = [
  { name: "Double hung", note: "both halves slide up and down" },
  { name: "Sliding", note: "glides side to side" },
  { name: "Casement", note: "swings out like a door" },
  { name: "Awning", note: "hinged along the top" },
  { name: "Bay", note: "angles out from the wall" },
  { name: "Bow", note: "a gentle outward curve" },
  { name: "Garden", note: "a glass box for plants" },
  { name: "Picture", note: "fixed glass, all view" },
];

export interface Town {
  name: string;
  lat: number;
  lon: number;
}
const towns: Town[] = [
  { name: "Knoxville", lat: 35.9606, lon: -83.9207 },
  { name: "Farragut", lat: 35.8845, lon: -84.1535 },
  { name: "Powell", lat: 36.0317, lon: -84.028 },
  { name: "Halls Crossroads", lat: 36.0776, lon: -83.9277 },
  { name: "Karns", lat: 35.975, lon: -84.12 },
  { name: "Oak Ridge", lat: 36.0104, lon: -84.2696 },
  { name: "Clinton", lat: 36.1034, lon: -84.1319 },
  { name: "Maryville", lat: 35.7565, lon: -83.9705 },
  { name: "Alcoa", lat: 35.7895, lon: -83.9738 },
  { name: "Seymour", lat: 35.8903, lon: -83.7246 },
  { name: "Sevierville", lat: 35.8681, lon: -83.5618 },
  { name: "Kodak", lat: 35.974, lon: -83.631 },
  { name: "Lenoir City", lat: 35.7973, lon: -84.256 },
  { name: "Loudon", lat: 35.7329, lon: -84.3338 },
  { name: "Sweetwater", lat: 35.6015, lon: -84.4613 },
  { name: "Kingston", lat: 35.8809, lon: -84.5085 },
  { name: "Rockwood", lat: 35.8656, lon: -84.6849 },
];

export interface Review {
  name: string;
  year: number;
  job: string;
  title: string;
  /** The reviewer's own words, whole sentences, sometimes shortened. */
  text: string;
}

/** The big quote card. */
export const leadReview: Review = {
  name: "Shaun Estep",
  year: 2024,
  job: "Replacement windows",
  title: "Second time around",
  text: "John was great at explaining the products and available options without pressuring me to buy or upgrade.",
};

export const reviews: Review[] = [
  {
    name: "Angie Pangie",
    year: 2024,
    job: "Windows and doors",
    title: "Easy to talk to",
    text: "John came over and within no time had a quote for our windows and doors. He was very easy to talk to and great at explaining every step of the process, from how they are made, to the top notch warranty they provide. About 5 weeks later they were professionally installed.",
  },
  {
    name: "Neil Giffen",
    year: 2023,
    job: "Siding and gutters",
    title: "Like a new house",
    text: "All work was conducted efficiently and professionally, with attention to every detail. The house looks like new!",
  },
  {
    name: "Monica Wilson",
    year: 2020,
    job: "Windows and doors",
    title: "Cooler upstairs",
    text: "John even suggested some ways to help us save money on our bay window. They cleaned up everything inside and out. The windows look amazing and have helped keep our upstairs cooler this summer.",
  },
  {
    name: "Janet Irwin",
    year: 2024,
    job: "Warranty service",
    title: "Same day service",
    text: "We had our windows replaced 3 years ago. We recently had an issue with 2 of our windows and called in for service. To our surprise, they sent someone out the same day and took care of us.",
  },
  {
    name: "Tim Hall",
    year: 2019,
    job: "Siding",
    title: "Done early",
    text: "John and his team followed through by starting and completing the job before we expected.",
  },
  {
    name: "Colin Seiss",
    year: 2022,
    job: "Gutters",
    title: "Windows are next",
    text: "Gutters done in a timely manner and very professional. Windows are next. Prices are the best in town",
  },
  {
    name: "Kelly Dicken",
    year: 2019,
    job: "Rotted wood and trim",
    title: "Fixed the rot",
    text: "We had rotted wood around our windows. This team came and removed and replaced the rotted wood and capped our windows. They look outstanding and transformed our house.",
  },
  {
    name: "Amber Evans",
    year: 2024,
    job: "Patio door",
    title: "Garage door to patio door",
    text: "We had a patio door installed where there was an existing garage door and John’s team did an awesome job.",
  },
];

/** What the two printed warranties cover at no charge. */
export const warranties = [
  {
    key: "windows",
    tab: "Windows and doors",
    item: "windows",
    term: "for as long as you own them",
    pdf: asset("B2VB8A43X02Z.pdf"),
    pdfLabel: "Read the window warranty",
    covered: [
      { name: "Labor", note: "The work to put it right" },
      { name: "Seal failure", note: "Fog trapped between the panes" },
      { name: "Broken glass", note: "If a pane cracks or breaks" },
      { name: "Screen repair", note: "On windows, not on patio doors" },
      { name: "Service calls", note: "No fee to come back out" },
    ],
    fine: "For the first owner, on windows and patio doors with our Clima Tech glass. Upkeep, cleaning, misuse, fire and acts of God are not covered.",
  },
  {
    key: "siding",
    tab: "Vinyl siding",
    item: "siding",
    term: "for as long as you own your home",
    pdf: asset("YZ3J8BNJF3JE.pdf"),
    pdfLabel: "Read the siding warranty",
    covered: [
      { name: "Labor", note: "The work to put it right" },
      { name: "Color fade", note: "If the sun washes it out" },
      { name: "Trim replacement", note: "Corners, edges and pieces" },
      { name: "Site inspection", note: "We come look at the problem" },
      { name: "Service calls", note: "No fee to come back out" },
    ],
    fine: "For the first owner, on our premium vinyl siding. Upkeep, cleaning, misuse, fire and acts of God are not covered.",
  },
];

export const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "What is the average cost of a good replacement window?",
    a: "Around Knoxville most double pane vinyl windows run $880 to $1,250 each, installed. That is an average for the area, not our price. John measures at your home and gives you one exact price in writing, free.",
    link: { label: "See costs for every service", href: "/window-and-siding-cost" },
  },
  {
    q: "How much does it cost to put new siding on a house?",
    a: "Vinyl siding around Knoxville averages $4 to $8 per square foot of wall, installed. The size of your walls, the style you pick and the wood under the old siding set the real number. We look at all three and write down one exact price before any work starts.",
    link: { label: "See low, medium and high ranges", href: "/window-and-siding-cost#cost-vinyl-siding" },
  },
  {
    q: "What is the cheapest time of year to replace windows?",
    a: "With us it does not matter. We do not run make believe discounts, so there is no sale to wait for. You get our best price the first time, in any month.",
  },
  {
    q: "How long does it take to replace windows?",
    a: "Most of the wait is for your windows to be made. One customer had theirs in about 5 weeks after the quote. The work itself goes fast. One Knoxville home had 25 windows done in two days.",
  },
  {
    q: "Who has the best replacement windows for the money?",
    a: "Get at least three quotes and compare the warranties, not just the prices. Ask if labor, glass and the installation are covered, and ask each company to leave you a copy. We leave ours with every quote.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. With your quote we hand you a copy of our contractor license and our proof of insurance, so you can check both yourself.",
  },
  {
    q: "Which towns do you work in?",
    a: `We work in Knoxville and the towns around it, including ${towns.slice(1).map((t) => t.name).join(", ").replace(/, ([^,]*)$/, " and $1")}. If you live close by, just ask.`,
  },
];

export const business = {
  name: "West Knox Windows and Siding",
  owner: { name: "John King", first: "John", title: "President" },
  phone: "(865) 297-8965",
  address: {
    street: "6767 Jubilee Center Way Suite 102",
    city: "Knoxville",
    state: "TN",
    zip: "37912",
    full: "6767 Jubilee Center Way Suite 102, Knoxville, TN 37912",
  },
  geo: { latitude: 36.0156629, longitude: -84.0105332 },
  /** Google's listing. Day 0 is Sunday; times are 24 hour, Knoxville time. */
  hours: [
    { label: "Monday to Friday", days: [1, 2, 3, 4, 5], opens: "08:00", closes: "20:00", text: "8 AM to 8 PM" },
    { label: "Saturday", days: [6], opens: "10:00", closes: "14:00", text: "10 AM to 2 PM" },
    { label: "Sunday", days: [0], opens: null, closes: null, text: "Closed" },
  ],
  google: {
    rating: 4.9,
    count: 28,
    readUrl: `https://www.google.com/maps/search/?api=1&query=West+Knox+Windows+And+Siding+Knoxville+TN&query_place_id=${PLACE}`,
    writeUrl: `https://search.google.com/local/writereview?placeid=${PLACE}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=West+Knox+Windows+And+Siding+Knoxville+TN&destination_place_id=${PLACE}`,
  },
  services,
  towns,
  seo: {
    title: "Replacement Windows in Knoxville, TN | West Knox Windows and Siding",
    siteName: "West Knox Windows and Siding",
    description:
      "Family owned company for replacement windows and vinyl siding in Knoxville, TN. Free quote at your home, one exact price and a lifetime limited warranty.",
    image: asset("6AQ1ZF0KR43V.jpg"),
    imageAlt: "West Knox Windows and Siding, a home with new windows, siding and gutters",
    icon: asset("9FXTYJ363W2A.png"),
    locale: "en_US",
    twitter: null,
    geo: { latitude: 36.0156629, longitude: -84.0105332 },
  } satisfies SiteSeo as SiteSeo,
};
