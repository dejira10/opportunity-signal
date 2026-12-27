/**
 * The cost page: average price ranges for the Knoxville area, by service.
 *
 * These are NOT West Knox prices. The company publishes none, so the page says
 * so at the top and beside every quote button. Checked on December 27, 2026.
 * When the owner confirms their own ranges, change the numbers here, set
 * `basis` to "ours", and read the page once from top to bottom.
 *
 * Every end of every range comes from a published guide. Some guides are by
 * other Knoxville companies, so the page describes them without naming them.
 *
 *  Windows     $450 and $1,600: keithwindow.com, Knoxville, July 2026
 *              $880 to $1,250 (double pane, Low E): modernize.com, Knoxville, August 2026
 *  Siding      $4 to $8: northknoxsidingandwindows.com, Knoxville, June 2026
 *              up to $12 (foam backed): fixr.com, 2026, through americanhomesiding.com, Knoxville
 *              The split at $6 is ours, close to This Old House's 2026 average of $6.13.
 *  Stone       $10 to $35 (manufactured): homeguide.com, national, 2025
 *              $13 to $22: thisoldhouse.com, national, 2026
 *  Patio door  $1,167 to $4,132, up to $6,500 with more panels: angi.com, national, September 2026
 *              $2,000 to $4,000: fixr.com, national, 2025
 *  Gutters     $5.30 to $9.30 a foot, guards $2.90 to $8.00: homeblue.com, Knoxville, 2025
 *              $9 to $13 a foot: angi.com, national, 2026
 *              Medium and high are gutters plus guards, added up and rounded.
 *  Rooms       $2,000 to $5,000 (screen a porch), up to $35,000 (new porch): homeguide.com, national, 2026
 *              from $20,000 (new porch): knoxdeckbuilders.com, Knoxville, December 2026
 *              $35,000 up (four season room): modernize.com, 2026; to $80,000: homeguide.com
 *              Check: Knoxville sunrooms run $13,000 to $93,000, homeblue.com
 *  Decks       $25 to $40 wood, $40 to $75 composite, $55 to $90 premium:
 *              knoxdeckbuilders.com, Knoxville, December 2026. Medium stops where high starts.
 */
export type Range = readonly [from: number, to: number];

export interface Tier {
  range: Range;
  /** What a job at this level usually is. */
  what: string;
}

export interface ServiceCost {
  /** Matches `business.services[].slug`. */
  slug: string;
  unit: string;
  low: Tier;
  medium: Tier;
  high: Tier;
  /** A whole job, worked out from the medium range. */
  example?: { size: string; count: number };
  basis: "Knoxville" | "national" | "both";
}

export const costs: ServiceCost[] = [
  {
    slug: "replacement-windows",
    unit: "per window",
    low: { range: [450, 880], what: "A basic vinyl window in a standard size" },
    medium: { range: [880, 1250], what: "Double pane glass with a coating that holds heat in" },
    high: { range: [1250, 1600], what: "Large, bay and bow windows, or upgraded glass" },
    example: { size: "Ten windows", count: 10 },
    basis: "Knoxville",
  },
  {
    slug: "vinyl-siding",
    unit: "per square foot of wall",
    low: { range: [4, 6], what: "Standard lap siding on a simple one story home" },
    medium: { range: [6, 8], what: "Thicker panels, more trim or a second story" },
    high: { range: [8, 12], what: "Foam backed panels, shake or board and batten" },
    example: { size: "A home with 1,800 square feet of wall", count: 1800 },
    basis: "both",
  },
  {
    slug: "stacked-stone",
    unit: "per square foot",
    low: { range: [10, 13], what: "Panels on a flat, easy to reach wall" },
    medium: { range: [13, 22], what: "Manufactured stone on a porch or the front of a home" },
    high: { range: [22, 35], what: "Columns, corners and tall walls, set piece by piece" },
    example: { size: "A 200 square foot front wall", count: 200 },
    basis: "national",
  },
  {
    slug: "patio-doors",
    unit: "per door",
    low: { range: [1200, 2000], what: "A basic two panel door in a standard size" },
    medium: { range: [2000, 4000], what: "Double pane glass, better rollers and a stronger frame" },
    high: { range: [4000, 6500], what: "Three or more panels, or a wider opening" },
    basis: "national",
  },
  {
    slug: "gutters",
    unit: "per foot",
    low: { range: [5, 9], what: "Aluminum gutters with no guards" },
    medium: { range: [9, 15], what: "Aluminum gutters with screen guards" },
    high: { range: [15, 21], what: "Wider gutters with solid top guards" },
    example: { size: "A home with 150 feet of gutter", count: 150 },
    basis: "both",
  },
  {
    slug: "screen-rooms",
    unit: "per project",
    low: { range: [2000, 5000], what: "Screens on a covered porch you already have" },
    medium: { range: [20000, 35000], what: "A new screen room with its own roof" },
    high: { range: [35000, 80000], what: "A glass sunroom with heating and cooling" },
    basis: "both",
  },
  {
    slug: "decks",
    unit: "per square foot",
    low: { range: [25, 40], what: "Treated wood, close to the ground" },
    medium: { range: [40, 55], what: "Composite boards, or a wood deck up high" },
    high: { range: [55, 90], what: "Premium boards with metal rails" },
    example: { size: "A 12 by 16 foot deck", count: 192 },
    basis: "Knoxville",
  },
];

const dollars = (value: number): string => `$${value.toLocaleString("en-US")}`;
export const rangeText = ([from, to]: Range): string => `${dollars(from)} to ${dollars(to)}`;
/** A whole job at the medium range, to the nearest $100. */
export const exampleText = (cost: ServiceCost): string | null => {
  if (cost.example === undefined) return null;
  const whole = (n: number) => Math.round((n * (cost.example?.count ?? 1)) / 100) * 100;
  return `${cost.example.size}, medium range, comes to about ${rangeText([whole(cost.medium.range[0]), whole(cost.medium.range[1])])}.`;
};
export const basisText: Record<ServiceCost["basis"], string> = {
  Knoxville: "Based on Knoxville prices",
  national: "Based on national prices",
  both: "Based on Knoxville and national prices",
};

export const costPage = { href: "/window-and-siding-cost", label: "Cost" } as const;

export const movers = [
  { icon: "home", name: "Size", note: "More windows, more wall or a longer run costs more in total. The price for each one often drops when you do them together." },
  { icon: "award", name: "What you pick", note: "Style, glass, color and thickness move you from the low range to the high one faster than anything else." },
  { icon: "users", name: "How hard it is to reach", note: "A second story, a steep yard or a tight side of the house adds hours to the job." },
  { icon: "wrench", name: "What is underneath", note: "Soft or rotted wood has to be fixed first. Taking off old siding often adds $1 to $2 per square foot." },
];

export const included = [
  { name: "A free visit", note: "John comes to your home and measures." },
  { name: "One exact price in writing", note: "You see the whole number before any work starts." },
  { name: "The installation", note: "Certified crews put it in, and the labor is covered too." },
  { name: "A copy of the warranty", note: "We leave ours with every quote, so you can compare." },
];

export const costFaqs = [
  {
    q: "Are these your prices?",
    a: "No. They are average prices, so you know what to expect before you call anyone. We used Knoxville prices where we found them and national prices where we did not. Your home, your sizes and your picks set the real price. John measures and writes down one exact number, and the visit is free.",
  },
  {
    q: "How much does it cost to replace 10 windows in Knoxville?",
    a: "About $8,800 to $12,500 for double pane vinyl windows, based on area averages of $880 to $1,250 each, installed. Basic windows can cost less. Bay, bow and very large windows cost more.",
  },
  {
    q: "How much does it cost to put vinyl siding on a house in Knoxville?",
    a: "Most vinyl siding here runs $4 to $8 per square foot of wall, installed. A home with 1,800 square feet of wall would be about $7,200 to $14,400. Foam backed siding can reach $12 per square foot.",
  },
  {
    q: "Why do quotes for the same job come out so different?",
    a: "They often leave out different things. Ask each company if the price covers taking out the old material, trim, cleanup, labor and the warranty. Then you are comparing the same job.",
  },
  {
    q: "Do prices change from town to town?",
    a: "We quote every town the same way, from Knoxville and Farragut to Oak Ridge, Maryville and Sevierville. John measures your home, and the size, your picks and the work it needs set the price.",
  },
];
