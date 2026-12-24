/**
 * Scroll-reveal attributes, computed instead of typed.
 *
 * Spread onto any element: `<li {...stagger(i)}>`. The element starts hidden
 * and animates in when scrolled into view (`src/scripts/scroll-reveal.ts`
 * toggles `data-reveal-visible`; `src/styles/global.css` animates). The delay
 * is a CSS variable, so any value works and no registry of delays is needed.
 */
export type RevealFrom = "up" | "down" | "left" | "right";

export interface RevealOptions {
  /** Where the element slides in from. Default: up. */
  from?: RevealFrom;
  /** Milliseconds to wait once in view. */
  delay?: number;
}

export const reveal = ({ from = "up", delay = 0 }: RevealOptions = {}) => ({
  "data-reveal": "",
  ...(from === "up" ? {} : { "data-reveal-from": from }),
  ...(delay > 0 ? { style: `--reveal-delay:${delay}ms` } : {}),
});

/** One item of a list: the `index`th reveals `step` ms after the one before, up to `max`. */
export const stagger = (index: number, options: { step?: number; max?: number; from?: RevealFrom } = {}) =>
  reveal({ from: options.from, delay: Math.min(index * (options.step ?? 100), options.max ?? 800) });
