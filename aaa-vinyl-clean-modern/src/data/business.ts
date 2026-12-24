/**
 * Business data, the single source of truth for the site. Every fact here is
 * from the business's own website, its Google profile or its BBB profile.
 */
import type { SiteSeo } from "@/lib/seo";
import { iconUrl, photos } from "@/data/photos";

const FOUNDED = 1959;
const GOOGLE_PLACE_ID = "ChIJ_____48UYogRYmlDaS-FutM";

/** The towns on the site: the biggest and closest from their BBB service area list. The quiz offers the same ones. */
export const towns = [
  "Decatur",
  "Huntsville",
  "Madison",
  "Athens",
  "Hartselle",
  "Cullman",
  "Somerville",
  "Guntersville",
  "Arab",
  "Albertville",
  "Moulton",
  "Falkville",
  "Laceys Spring",
  "Owens Cross Roads",
] as const;

/** Service names double as the quiz's answers, so a card can open the quiz with its service picked. */
export const services = [
  {
    name: "Vinyl siding",
    icon: "siding",
    description: "New siding in the color you pick. You never have to paint it, so your weekends stay yours.",
    jobs: ["Whole house siding", "Old siding replaced", "CertainTeed colors"],
    photo: photos.siding,
  },
  {
    name: "Replacement windows",
    icon: "window",
    description: "Simonton vinyl windows, Energy Star rated, measured for your house and set by our own crew.",
    jobs: ["One window or the whole house", "Low e glass", "Argon gas fill"],
    photo: photos.windows,
  },
  {
    name: "Patio, entry and storm doors",
    icon: "door",
    description: "Simonton sliding glass doors with the same energy saving glass as our windows, plus front doors and storm doors.",
    jobs: ["Sliding patio doors", "Entry doors", "Storm doors"],
    photo: photos.doors,
  },
  {
    name: "Vinyl trim",
    icon: "trim",
    description: "We cover the wood trim around your roofline, porch and windows in vinyl, so there is no more scraping and painting it.",
    jobs: ["Wood trim covered", "Porch columns", "Around windows"],
    photo: photos.trim,
  },
];

const seo: SiteSeo = {
  title: "Vinyl Siding and Windows in Decatur, AL | AAA Vinyl Siding",
  siteName: "AAA Vinyl Siding & Windows Co.",
  description:
    "Vinyl siding and replacement windows in Decatur, Huntsville and North Alabama, put in by our own crew since 1959. Call AAA Vinyl for a free estimate.",
  image: photos.hero.src,
  icon: iconUrl,
  imageAlt: photos.hero.alt,
  locale: "en_US",
  twitter: null,
  geo: { latitude: 34.5188212, longitude: -86.8350365 },
};

export const business = {
  name: "AAA Vinyl Siding & Windows Co.",
  shortName: "AAA Vinyl",
  tagline: "Vinyl siding, windows and doors for homes across North Alabama, put in by our own crew.",
  phone: "(256) 351-0712",
  phoneHuntsville: "(256) 726-9080",
  email: "info@aaavinyl.net",
  address: {
    street: "160 Hagood Dr",
    city: "Somerville",
    state: "AL",
    zip: "35670",
    full: "160 Hagood Dr, Somerville, AL 35670",
  },
  founded: FOUNDED,
  hours: [
    { days: "Monday to Saturday", time: "8 AM to 6 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  ctaLabel: "Get a Fast Quote",
  seo,

  nav: [
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Our Work", href: "/#work" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Areas", href: "/#areas" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],

  stats: [
    { value: new Date().getFullYear() - FOUNDED, decimals: 0, label: "years in business" },
    { value: 4.7, decimals: 1, label: "stars on Google" },
    { value: 31, decimals: 0, label: "Google reviews" },
  ],

  heroTrust: ["Licensed and insured", "Free estimates", "No subcontractors"],

  reviews: {
    rating: 4.7,
    total: 31,
    href: `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`,
    /** Word for word from Google, cut only at whole sentences. */
    items: [
      {
        name: "scout71",
        rating: 5,
        text: "I highly recommend AAA Vinyl Siding and Windows Company. They were very informative and reasonably priced. They completed our vinyl siding and new windows with the highest quality and on schedule. Cindy and Willie are easy to work with and they care about their customers.",
        subheading: "Vinyl siding and windows",
      },
      {
        name: "Larry Franks",
        rating: 5,
        text: "AAA Vinyl and Windows removed and replaced all of the windows on our office building. They came out and recommended what we needed and once we agreed on windows and price, they were extremely professional, on time to work, and did exactly what they said they would do.",
        subheading: "Office building windows",
      },
      {
        name: "Bonnie Woodall",
        rating: 5,
        text: "Love our windows & doors. We had 30 windows, 4 sliding doors & one single door that was installed. They cleaned up all scrap materials really great leaving us with no mess to deal with.",
        subheading: "Windows and doors",
      },
    ],
    welcome: {
      name: "Colleen Zambon",
      text: "My house now looks brand new and I am more than pleased with everything AAA has done for me.",
    },
    promise: {
      name: "John Kuhlman",
      text: "Willie will go above and beyond to make sure the job is done correctly and to your satisfaction.",
    },
    initials: ["CZ", "LF", "BW", "JK"],
  },

  faqs: [
    {
      question: "How much does vinyl siding cost in Decatur?",
      answer:
        "It depends on three things. How much wall you have, which siding you pick, and what has to come off first. We don't post a flat price because no two houses are the same. We come out, measure, and give you a free estimate.",
    },
    {
      question: "Do you use subcontractors?",
      answer: "No. We always do our own work, so the people you meet are the people who answer for the job.",
    },
    {
      question: "How long does vinyl siding last?",
      answer:
        "Good vinyl siding that is put up right usually lasts 20 to 40 years. You never have to paint it. A garden hose and mild soap will keep it clean.",
    },
    {
      question: "Can you put vinyl siding over old siding?",
      answer:
        "Sometimes. If the old wall is flat, dry and solid, new siding can often go right over it. If the wood is soft or the old siding is loose, it needs to come off first. We check that when we measure.",
    },
    {
      question: "Will new windows lower my energy bill?",
      answer:
        "They can help. Our windows are Energy Star rated. They have low e glass, which is a clear coating that keeps heat where you want it, and argon gas sealed between the panes to slow the heat passing through. How much you save depends on the windows you have now.",
    },
    {
      question: "What brands do you install?",
      answer:
        "CertainTeed vinyl siding, and Simonton windows and patio doors. If you want another brand of siding, ask us. We can get others.",
    },
    {
      question: "Do you have any specials on windows?",
      answer: "Yes. When you buy 10 windows, you get a $300 credit. Ask about it when we measure.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "Decatur, Huntsville and the towns around them, all across North Alabama. We are based in Somerville. If you don't see your town on the map, call and ask.",
    },
  ],

  processSteps: [
    { title: "Tell us what you need", description: "Call us or answer five quick questions. It takes about a minute.", icon: "clipboard" },
    { title: "We come out and measure", description: "We look at the house, help you pick colors and styles, and give you a free estimate.", icon: "calendar" },
    { title: "Our own crew installs it", description: "The same company you hired does the work and cleans up the scraps.", icon: "home" },
  ],

  reasons: [
    {
      title: "We do our own work",
      description: "We never sub a job out. The crew at your house works for us, so there is no guessing who to call.",
      photo: photos.reasonCrew,
    },
    {
      title: "You deal with the owners",
      description: "Willie and Cindy Eaton run the company. Cindy helps you choose. Willie makes sure the job is right.",
      photo: photos.reasonOwners,
    },
    {
      title: "This is all we do",
      description: "Siding, windows, doors and trim. The company has been at it since 1959, and it is still the whole business.",
      photo: photos.reasonProducts,
    },
  ],

  whyChooseUs: [
    "Our own crew on every job",
    "Licensed and insured",
    "Free estimates",
    "Family owned and operated",
    "In business since 1959",
    "CertainTeed siding",
    "Simonton windows and doors",
    "Energy Star rated windows",
  ],

  brands: [
    { name: "CertainTeed", what: "vinyl siding" },
    { name: "Simonton", what: "windows and patio doors" },
    { name: "Energy Star", what: "rated windows" },
  ],

  socialPlatforms: [
    { name: "Facebook", href: "https://www.facebook.com/AAAVinylSidingWindowCo/", icon: "facebook" },
    { name: "Instagram", href: "https://www.instagram.com/aaa_vinyl/", icon: "instagram" },
  ],
};
