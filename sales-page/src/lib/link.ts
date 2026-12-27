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

export const previewUrl = (id: string): string => `https://site-${id}.${sales.previewHost}/`;

export const cleanName = (value: string): string => value.replace(/\s+/g, " ").trim().slice(0, 70);

export const salesLink = (origin: string, id: string, name: string): string => `${origin}/?${new URLSearchParams({ site: id, name })}`;
