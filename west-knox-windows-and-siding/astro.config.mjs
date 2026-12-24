// @ts-check
import { defineConfig } from "astro/config";
import heysegment from "@heysegment/astro";
import tailwindcss from "@tailwindcss/vite";

/**
 * Hosting is the platform's: `heysegment()` is the one adapter a site builds
 * with, and it takes no options. It also self-hosts the two fonts named in
 * src/theme/font-manifest.json. Everything else here is the site's own.
 */
export default defineConfig({
  output: "static",
  adapter: heysegment(),
  // A page is `/about`, never `/about/`: it is built as about.html, which the host serves at /about,
  // so every link, canonical URL and the address that answers agree (no redirect on a click).
  trailingSlash: "never",
  build: { format: "file" },
  vite: {
    plugins: [tailwindcss()],
  },
});
