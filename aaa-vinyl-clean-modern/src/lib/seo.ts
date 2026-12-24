/**
 * Page metadata, resolved from three layers: the site's defaults
 * (`business.seo`), what a page passes to Layout (`seo={{ … }}`), and the
 * page's URL. Every page starts complete; a page names only what differs.
 * Pure, so what a page ends up with can be reasoned about (and tested)
 * without rendering.
 */

/** The site-wide defaults, from `business.seo`. */
export interface SiteSeo {
  /** The home page's title, and the fallback when a page sets none. */
  title: string;
  /** Appended to every other page's title: "Services | Business Name". */
  siteName: string;
  description: string;
  /** An absolute URL to the default social image (1200×630). */
  image: string;
  /**
   * An absolute URL to the site's icon (the favicon): a hosted image, uploaded
   * with `heysegment sites images upload` (an SVG, or a square PNG up to
   * 512 px and 50 KB), never a file in `public/`.
   */
  icon: string;
  imageAlt?: string;
  /** `en_US` form. */
  locale: string;
  /** "@handle", or null. */
  twitter: string | null;
  geo: { latitude: number; longitude: number } | null;
}

/**
 * The address a page answers at. Pages are built as files (`about.html`) and
 * the host serves each at its name (`/about`, `trailingSlash: "never"` in
 * astro.config.mjs), so a build's path loses its `.html`, and `index` its name:
 * `/about.html` → `/about`, `/index.html` → `/`. In `astro dev` the path is
 * already the address.
 */
export const pagePathOf = (pathname: string): string => {
  const bare = pathname.replace(/\.html$/, "").replace(/\/index$/, "");
  return bare === "" ? "/" : bare;
};

/** What a page may override. Every field is optional; an absent field inherits. */
export interface PageSeo {
  /** The page's own title; the site name is appended. */
  title?: string;
  description?: string;
  /** An image for this page: absolute, or a path on the site. */
  image?: string;
  imageAlt?: string;
  /** Open Graph type. Default: website. */
  type?: "website" | "article";
  /** Keep this page out of search results. */
  noindex?: boolean;
  /** Only when the page is a copy of another URL. Default: the page's own URL. */
  canonical?: string;
}

/** What Layout writes into <head>. */
export interface ResolvedSeo {
  title: string;
  description: string;
  canonical: string;
  robots: string | null;
  siteName: string;
  locale: string;
  lang: string;
  type: "website" | "article";
  image: string;
  imageAlt: string | null;
  twitterCard: "summary_large_image";
  twitterSite: string | null;
}

/** An absolute URL for `value`: as given when it already is one, else resolved against the site. */
export const absoluteUrl = (value: string, site: URL): string =>
  /^https?:\/\//.test(value) ? value : new URL(value, site).href;

export const resolveSeo = (site: SiteSeo, page: PageSeo, pageUrl: URL, siteUrl: URL): ResolvedSeo => ({
  title: page.title === undefined ? site.title : `${page.title} | ${site.siteName}`,
  description: page.description ?? site.description,
  canonical: page.canonical === undefined ? new URL(pagePathOf(pageUrl.pathname), siteUrl).href : absoluteUrl(page.canonical, siteUrl),
  robots: page.noindex ? "noindex, nofollow" : null,
  siteName: site.siteName,
  locale: site.locale,
  lang: site.locale.split("_")[0] ?? "en",
  type: page.type ?? "website",
  image: absoluteUrl(page.image ?? site.image, siteUrl),
  imageAlt: page.imageAlt ?? (page.image === undefined ? (site.imageAlt ?? null) : null),
  twitterCard: "summary_large_image",
  twitterSite: site.twitter,
});
