/** What a sales link carries, read and written in one place. */
import { sales } from "@/data/sales";

const ID = /^[0-9a-z]{12}$/;

/** A site's id from the id itself or from its preview address. Null when it is neither. */
export const siteIdOf = (value: string): string | null => {
  const text = value.trim().toLowerCase();
  if (ID.test(text)) return text;
  try {
    const { hostname } = new URL(text.includes("://") ? text : `https://${text}`);
    const id = hostname.endsWith(`.${sales.previewHost}`) ? hostname.slice(0, -sales.previewHost.length - 1).replace(/^site-/, "") : "";
    return ID.test(id) ? id : null;
  } catch {
    return null;
  }
};

/** "https://www.Acme.com/about" and "acme.com" are the same website. */
export const domainOf = (value: string): string => value.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/[/?#:].*$/, "").replace(/^www\./, "").replace(/\.$/, "");

/** The name of the file about a finished site, from the business's web address or the site's id: its fingerprint, so the address can't be read from it. */
export const readyKey = async (of: string): Promise<string> => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ready:${of}`));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
};

export type Ready = { site?: string; name?: string; before?: string; after?: string };

/** What is known about a finished site, or null when it is not on the list. */
export const findReady = async (of: string): Promise<Ready | null> => {
  try {
    const response = await fetch(`/ready/${await readyKey(of)}.json`, { signal: AbortSignal.timeout(3000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
};

export const previewUrl = (id: string): string => `https://site-${id}.${sales.previewHost}/`;

export const cleanName = (value: string): string => value.replace(/\s+/g, " ").trim().slice(0, 70);

export const salesLink = (origin: string, id: string, name: string): string => `${origin}/?${new URLSearchParams({ site: id, name })}`;
