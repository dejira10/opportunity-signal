/**
 * The skip link ("Skip to main content", the first stop in the tab order, in
 * Nav) jumps to `#main-content`: the page's <h1>, which is where the page's
 * own content starts, after the nav and the breadcrumb. Every page has exactly
 * one <h1>; Heading and Eyebrow put these on whichever <h1> they render, and a
 * hand-written <h1> spreads them itself.
 */
export const MAIN_CONTENT_ID = "main-content";

/** Makes the heading the skip target and focusable, so focus (and a screen reader) lands on it. */
export const mainContentAttrs = { id: MAIN_CONTENT_ID, tabindex: -1 } as const;

/**
 * No focus ring on a heading. (The page's scroll-padding-top in global.css keeps
 * it clear of the fixed nav when the skip link scrolls to it.)
 */
export const mainContentClass = "outline-none";
