# Elkins Construction Co

One page spec site for Elkins Construction Co in Mobile, AL, in the Coastal
Serif style, started from the Clean Modern template. HeySegment site
E6WASVZG4WB9. Home, Privacy, Terms and 404 only.

- `src/data/business.ts` holds every fact and most of the copy.
- `src/data/photos.ts` holds every picture. The first four are AI made scenery,
  used only as backgrounds. The rest are real job photos from the company's
  old website.
- The quiz is `components/quote/` with `scripts/quote-quiz.ts`. It posts to the
  `quizLead` submission, and the closing form posts to `contactForm`. The local
  server and the preview post to production, so block `**/hs/**` in tests.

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
- Google reviews are written into `src/data/business.ts`, word for word.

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

## Cost page

`/siding-cost` shows low, medium and high averages for every service. All the
numbers live in `src/data/costs.ts`, with the source link and the date checked
for each one. They are published averages, not Elkins prices: once the owner
confirms real prices, change them there and the cost page, the service pop-ups
and the home page questions all follow.
