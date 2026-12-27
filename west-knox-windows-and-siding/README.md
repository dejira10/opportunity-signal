# West Knox Windows and Siding

A one page website with a quote quiz, plus Privacy Policy, Terms and a 404 page.
Built with Astro and Tailwind, hosted on Heysegment (site `0JQC9C6M0BS6`).

## Where things are

| What | Where |
| --- | --- |
| Business facts, services, towns, reviews, warranty, questions | `src/data/business.ts` |
| Cost page: average ranges by service, their sources, cost questions | `src/data/costs.ts` (area averages, not the company's own prices, until the owner confirms them) |
| Colors | `src/theme/theme.css` |
| Fonts | `src/theme/font-manifest.json` |
| Home page sections | `src/components/home/` |
| "Learn more" pop ups on the service cards | `details` in `src/data/business.ts`, `src/components/home/ServiceDialog.astro` |
| Quote quiz, in the hero and the pop up | `src/components/quiz/`, `src/scripts/quiz.ts` |
| Call back form | `src/components/home/FinalCta.astro`, `src/scripts/contact-form.ts` |
| Open now chip | `src/scripts/open-status.ts` |
| Header, footer, phone bar, schema | `src/components/global/` |

## Rules that are easy to break

- The quiz answers in `Quiz.astro` must match the options of the `quizLead` submission exactly.
- Copy uses no dashes, hyphens or colons.
- Yellow is for calls and one card only. Everything else that is a button is blue.
- Photos in `business.ts` are the company's own jobs, except the Knoxville skyline in the hero
  and the patio door, which are stock.

## Commands

```bash
bun install
bun run check
bun run build
heysegment sites validate
```

`bun run dev` sends real form posts to the live submissions. Mock them when testing.
