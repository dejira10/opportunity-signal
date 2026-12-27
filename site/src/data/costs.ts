/**
 * Every price on the site, in one place. Change a range here and the cost
 * page, the service pop-ups and the home page questions all follow.
 *
 * None of these are Elkins prices. They are published averages, all checked on
 * December 27, 2026. When the owner confirms real prices, replace the numbers,
 * set `basis` to say so, and reword COST_NOTE and the first cost question.
 *
 * SOURCES, by service (LF = linear foot, SF = square foot)
 *
 * vinyl-siding, national, installed, per SF of wall
 *   https://www.fixr.com/costs/vinyl-siding (updated January 28, 2026)
 *     standard grade $4 to $7 (low), premium grade $6 to $10 (medium), insulated $7 to $12 (high)
 *   https://homeguide.com/costs/vinyl-siding-cost (January 28, 2025)
 *     lap $4 to $7, insulated $6 to $12; wall area: 1,500 SF house = 1,200 SF, 2,000 SF house = 1,700 SF
 *   A Mobile page was found (contractorplus.app) and rejected: it works out to $326 per SF.
 *
 * fiber-cement-siding, national, installed, per SF of wall
 *   https://www.angi.com/articles/cost-of-hardie-board-siding.htm (updated October 28, 2026)
 *     $7 to $18, average $12.50; lap tops out at $14, board and batten at $18
 *   https://homeguide.com/costs/fiber-cement-siding-cost: $6 to $15
 *   https://www.fixr.com/costs/fiber-cement-siding-installation (January 22, 2026): $5 to $14
 *   THE SPLIT IS OURS: the ends ($7, $18) are Angi's. We split at $10 and at $14, where lap siding tops out.
 *
 * replacement-windows, national, installed, per window
 *   https://homeguide.com/costs/window-replacement-cost (February 5, 2026): $450 to $1,500, average $900
 *   https://www.angi.com/articles/how-much-does-window-replacement-cost.htm (October 15, 2026): average $750
 *   THE SPLIT IS OURS: the ends are HomeGuide's. We split at $750 (Angi's average) and at $1,100.
 *
 * soffit-fascia-trim, national, installed, per LF
 *   https://homeguide.com/costs/soffit-and-fascia-replacement-cost (November 7, 2025)
 *     fascia $5 to $12; soffit 1 foot wide $4 to $11, 2 feet wide $8 to $22; both together $9 to $34
 *   Medium is fascia plus 1 foot soffit ($9 to $23), high is fascia plus 2 foot soffit ($13 to $34): their figures, added up.
 *
 * seamless-gutters, MOBILE, installed, per LF
 *   https://homeownerhenry.com/gutters/alabama/mobile (page undated; quotes reported by Mobile homeowners)
 *     5 inch $7 to $13 (low), 6 inch $9 to $16 (medium), guards $6 to $15
 *   High is 6 inch plus guards ($15 to $31): their figures, added up.
 *   Cross check: https://www.homewyse.com/services/cost_to_install_seamless_gutters.html (May 2026), national $6.29 to $10.45
 *
 * screen-rooms, MOBILE, per project
 *   https://mobilescreenedporches.com/articles/screened-porch-cost-alabama (June 27, 2026)
 *     closing in an open porch $8,000 to $18,000 (low), aluminum screen room $12,000 to $28,000 (medium),
 *     sunroom addition $35,000 to $80,000 and up (high)
 *
 * hurricane-protection, national, per SF of opening
 *   https://www.angi.com/articles/how-much-hurricane-shutters-cost.htm (September 3, 2026)
 *     removable fabric $5 to $15 (low), storm panels $10 to $20 (medium), permanent fabric $25 to $50 (high)
 *   https://homeguide.com/costs/hurricane-shutters-cost (February 5, 2026): panels and fabric $5 to $30, roll down $20 to $50
 *
 * decks-porches, MOBILE, installed, per SF
 *   https://redbranchconstruction.com/deck-cost-mobile-al/ (October 19, 2026)
 *     treated wood $40 to $60 (low), composite $55 to $80 (medium), covered $80 to $120 and up (high);
 *     12 x 16 composite $10,560 to $15,360
 *   Cross check: https://www.aldeckco.com/blog/deck-cost-pricing-guide-baldwin-county/ (August 30, 2026), composite $50 to $75
 */
import type { QuizService } from "@/data/business";

export const COST_PAGE = "/siding-cost";

export type Range = readonly [low: number, high: number];

export interface CostLevel {
  range: Range;
  /** What a job at this level usually is. */
  line: string;
}

export interface ServiceCost {
  /** Matches the service's slug in business.ts, and is its anchor on the cost page. */
  slug: string;
  quiz: QuizService;
  name: string;
  unit: string;
  basis: "Based on national prices" | "Based on Mobile prices";
  intro: string;
  low: CostLevel;
  medium: CostLevel;
  high: CostLevel;
  /** A worked example at the medium range: `amount` units, described by `job`. */
  example?: { amount: number; job: string };
}

const money = (value: number): string => `$${value.toLocaleString("en-US")}`;
export const rangeText = ([low, high]: Range): string => `${money(low)} to ${money(high)}`;
export const times = ([low, high]: Range, amount: number): Range => [low * amount, high * amount];

export const costs: ServiceCost[] = [
  {
    slug: "vinyl-siding",
    quiz: "Vinyl siding",
    name: "Vinyl siding",
    unit: "per square foot of wall",
    basis: "Based on national prices",
    intro: "Thickness sets the price. Thicker panels hang straighter and stand up to more wind.",
    low: { range: [4, 7], line: "Standard lap panels on simple walls." },
    medium: { range: [6, 10], line: "Thicker panels that resist dents and warping." },
    high: { range: [7, 12], line: "Insulated panels with foam behind them." },
    example: { amount: 1700, job: "A house with 1,700 square feet of wall" },
  },
  {
    slug: "fiber-cement-siding",
    quiz: "Fiber cement siding",
    name: "Fiber cement siding",
    unit: "per square foot of wall",
    basis: "Based on national prices",
    intro: "It costs more than vinyl because the boards are heavier and slower to hang.",
    low: { range: [7, 10], line: "Plain lap boards on a one story house." },
    medium: { range: [10, 14], line: "Lap boards and trim on an average house." },
    high: { range: [14, 18], line: "Board and batten, or tall walls with gables." },
    example: { amount: 1700, job: "The same 1,700 square feet of wall" },
  },
  {
    slug: "replacement-windows",
    quiz: "Replacement windows",
    name: "Replacement windows",
    unit: "per window",
    basis: "Based on national prices",
    intro: "Size and frame matter most. Homes near the water may also need impact rated glass, which costs more.",
    low: { range: [450, 750], line: "A standard size with a basic frame." },
    medium: { range: [750, 1100], line: "A vinyl window with better glass." },
    high: { range: [1100, 1500], line: "Large openings and upgraded glass." },
    example: { amount: 10, job: "Ten windows" },
  },
  {
    slug: "soffit-fascia-trim",
    quiz: "Soffit, fascia and trim",
    name: "Soffit, fascia and trim",
    unit: "per foot of roof edge",
    basis: "Based on national prices",
    intro: "This one is measured along the edge of the roof. Rotten wood underneath adds to it.",
    low: { range: [5, 12], line: "Fascia only, the board behind the gutter." },
    medium: { range: [9, 23], line: "Fascia plus soffit one foot wide." },
    high: { range: [13, 34], line: "Fascia plus soffit two feet wide." },
    example: { amount: 150, job: "A roof edge 150 feet long" },
  },
  {
    slug: "seamless-gutters",
    quiz: "Seamless gutters",
    name: "Seamless gutters",
    unit: "per foot of gutter",
    basis: "Based on Mobile prices",
    intro: "Heavy Gulf rain is why bigger gutters are worth pricing here.",
    low: { range: [7, 13], line: "Aluminum gutter, 5 inches wide." },
    medium: { range: [9, 16], line: "Aluminum gutter, 6 inches wide." },
    high: { range: [15, 31], line: "The 6 inch gutter with leaf protection." },
    example: { amount: 150, job: "A run of 150 feet" },
  },
  {
    slug: "screen-rooms",
    quiz: "Screen or sun room",
    name: "Screen rooms and sun rooms",
    unit: "per project",
    basis: "Based on Mobile prices",
    intro: "The big question is what you already have. A roof and a good slab save the most.",
    low: { range: [8000, 18000], line: "Screening in a covered porch you have." },
    medium: { range: [12000, 28000], line: "An aluminum screen room." },
    high: { range: [35000, 80000], line: "A glass sun room built as an addition." },
  },
  {
    slug: "hurricane-protection",
    quiz: "Hurricane protection",
    name: "Hurricane protection",
    unit: "per square foot of opening",
    basis: "Based on national prices",
    intro: "You pay for the size of each opening, and for how little work you want before a storm.",
    low: { range: [5, 15], line: "Fabric you put up and take down." },
    medium: { range: [10, 20], line: "Metal panels stored until a storm." },
    high: { range: [25, 50], line: "Fabric systems that stay mounted." },
    example: { amount: 150, job: "Ten windows of 15 square feet each" },
  },
  {
    slug: "decks-porches",
    quiz: "Decks and porches",
    name: "Decks and patio covers",
    unit: "per square foot of deck",
    basis: "Based on Mobile prices",
    intro: "Synthetic boards cost more up front and never need stain. Columns and handrails are priced with your free estimate.",
    low: { range: [40, 60], line: "A treated wood deck, for comparison." },
    medium: { range: [55, 80], line: "A deck with synthetic boards." },
    high: { range: [80, 120], line: "A deck with a roof over it." },
    example: { amount: 192, job: "A 12 by 16 foot deck" },
  },
];

export const costOf = (slug: string): ServiceCost => {
  const cost = costs.find((item) => item.slug === slug);
  if (!cost) throw new Error(`No cost ranges for ${slug}`);
  return cost;
};

const vinyl = costOf("vinyl-siding");
const fiber = costOf("fiber-cement-siding");
const vinylPrice = rangeText(vinyl.medium.range);
const fiberPrice = rangeText(fiber.medium.range);

/** The short answer at the top of the cost page. */
export const COST_ANSWER = `Vinyl siding averages ${vinylPrice} per square foot of wall, installed. On a house with 1,700 square feet of wall, that is about ${rangeText(times(vinyl.medium.range, 1700))}.`;
export const COST_NOTE = "These are average prices from published guides. They are not Elkins prices. Yours comes with a free estimate.";

export const costFactors = [
  { title: "Size", text: "Walls, roof edges and openings are measured, not guessed. A two story house has more wall than a ranch with the same floor plan.", icon: "ruler" },
  { title: "Materials", text: "Thickness, color and brand all move the number. So does trim, which takes more cutting than a flat wall.", icon: "swatch" },
  { title: "Access", text: "Tall gables, tight side yards and big shrubs slow a job down. An open one story wall goes quicker.", icon: "home" },
  { title: "What is already there", text: "Old siding may have to come off. Damp, soft wood behind it needs fixing before anything new goes on.", icon: "boards" },
];

export const costIncludes = [
  "A free estimate, measured at your house",
  "Work done by trained installers",
  "A company that is licensed, insured and bonded",
  "A lifetime warranty on most of the products we install",
];

export const costFaqs = [
  {
    question: "Are these your prices?",
    answer:
      "No. These are average prices, not Elkins prices. Some come from Mobile and some are national, and each service says which. Use them to plan, then let us measure and give you your own number for free.",
  },
  {
    question: "How much does it cost to side a 2,000 square foot house in Mobile?",
    answer: `A house that size has around 1,700 square feet of wall. At national averages, vinyl comes to about ${rangeText(times(vinyl.medium.range, 1700))} and fiber cement to about ${rangeText(times(fiber.medium.range, 1700))}.`,
  },
  {
    question: "Is vinyl or fiber cement siding cheaper?",
    answer: `Vinyl. The medium range is ${vinylPrice} per square foot of wall, against ${fiberPrice} for fiber cement. Fiber cement gives you the look of painted wood, and it will need paint again some day.`,
  },
  {
    question: "Why are the ranges so wide?",
    answer: "Because no two houses match. One wall is flat and open. The next has gables, ten windows and rot at the bottom. Measuring is the only way to narrow it down.",
  },
  {
    question: "Does an estimate cost anything?",
    answer: "No. Estimates are free in Mobile, across Baldwin County and over into Mississippi.",
  },
];
