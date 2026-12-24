/**
 * The four surfaces a band can sit on. One vocabulary for sections, waves
 * and headers, so a divider's colors come from the tones it joins and never
 * from a second list of color names.
 *
 * The dark band is the charcoal ink (`bg-foreground`); text on it is the
 * page color (`text-background`), which is what carries the photo bands.
 */
export type Tone = "page" | "card" | "brand" | "dark";

/** Background + the text color placed on it. */
export const toneClass = (tone: Tone): string =>
  ({
    page: "bg-background text-foreground",
    card: "bg-card text-foreground",
    brand: "bg-primary text-primary-foreground",
    dark: "bg-foreground text-background",
  })[tone];

/** The background alone, for an edge that must match a neighbour. */
export const toneBackground = (tone: Tone): string =>
  ({ page: "bg-background", card: "bg-card", brand: "bg-primary", dark: "bg-foreground" })[tone];

/** The tone's background as a text color, for an SVG filled with currentColor. */
export const toneFill = (tone: Tone): string =>
  ({ page: "text-background", card: "text-card", brand: "text-primary", dark: "text-foreground" })[tone];

/** Whether text on this tone is the light-on-dark kind. */
export const isInverted = (tone: Tone): boolean => tone === "brand" || tone === "dark";
