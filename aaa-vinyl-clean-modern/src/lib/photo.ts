/**
 * A decorative background photo (a hero, the final CTA, the feature CTA) is
 * painted as a CSS background, not an <img>: the heading over it carries the
 * meaning, and a file that fails to load (an example URL, a removed photo)
 * then paints nothing at all. An <img alt=""> with a size still gets Chrome's
 * broken-image icon and border. Either way the band's own color and its
 * overlay show through, so the text stays readable.
 *
 *   <div class="absolute inset-0 bg-cover bg-center" style={backgroundPhoto(src)} aria-hidden="true"></div>
 *
 * The URL comes from `src/data/photos.ts`; JSON.stringify quotes and escapes it
 * so it stays one CSS string.
 */
export const backgroundPhoto = (src: string): string =>
  `background-image: url(${JSON.stringify(src)})`;
