# Template one

A photo-led Astro site template for the Websites product: a warm limestone
page, full-bleed photos under a charcoal wash, a terracotta clay for every call
to action, and editorial Newsreader headings whose italic words carry the
color.

Every photo is a stand-in hosted with the template (`photos` in
`src/data/business.ts`). Replace each one with the business's own: the
template is built around them.

## Runtime contract

- Bun 1.3.14 or newer is the package manager and command runner, and Node 22.23.4 or
  newer runs the type check and the build (`heysegment sites validate` checks both).
- Astro is pinned to `7.5.2` for reproducible builds.
- Hosting is the platform's: `adapter: heysegment()` from `@heysegment/astro`.
  Pages are static unless they say otherwise (`export const prerender = false`).
- `src/theme/theme.css` and `src/theme/font-manifest.json` are required platform
  contracts: `heysegment sites validate` says what they must hold, file by
  file, and the platform's guide prints with any problem it finds.
- Nothing lives in `public/`: the icon and every image are hosted (upload with
  `heysegment sites images upload`, then use the URL it prints).
- Google reviews and the map come from `src/heysegment/client.ts` in a
  `<script>` as the page loads (see `ReviewsWall` and `ServiceAreaMap`): the
  reviews written into `src/data/business.ts` show first and stay when the
  business has no Google profile yet.

## Local setup

From this directory:

```sh
bun install --frozen-lockfile
bun run dev
```

The development server is available at `http://localhost:4321` by default.

Type-check it (`heysegment-astro check`, from `@heysegment/astro`) and build it with:

```sh
bun run check
bun run build
```

To simulate the standalone project users receive, archive this directory without
`node_modules`, `dist`, `.astro`, `.wrangler`, `.git`, `.env`, or `.heysegment`,
then install using the standalone `bun.lock` shipped with the template.

## Platform validation

From this directory, `heysegment sites validate` runs every check a push must
pass and says what to change; `bun run check` and `bun run build` must be clean first.

The current platform validation contract expects these exact files:

- `src/theme/theme.css`
- `src/theme/font-manifest.json`
- `astro.config.mjs`
- `src/layouts/Layout.astro`
- `src/styles/global.css`

It validates the theme (the closed palette and its 12 color tokens, the two font
tokens), the manifest-driven font wiring, and a successful production build.
