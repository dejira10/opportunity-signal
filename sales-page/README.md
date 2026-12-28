# Sales page

GetRanked Marketing's page that sells any preview website to any local service business, in the GetRanked colors (`src/theme/theme.css`). The link decides which site it shows and whose name is on it.
Hosted on Heysegment (site `WEGEJ60RNDPX`), kept out of search.

    /?site=<12 character site id>&name=<business name>

Make links at `/make-link`: paste the preview address, type the business name, copy.

## What to change, and where

Everything is in `src/data/sales.ts`: brand, price, monthly price, what is included, steps, questions, and the sample websites (`trades`, and `sampleSite` in the "See it before you buy" card).

- `paymentLink`: a Stripe Payment Link. The site id is added as `client_reference_id`, so each payment says which website it is for.
- `bookingLink`: a Calendly or other booking link. The site id is added as `utm_content`.
- `offer.sold`: add 1 after each sale. The pay button goes away at 20 sales or on `offer.ends`.

While a link is empty, its button says it is not connected yet.

## Good to know

- When someone types the address of a business in `prebuilt` (`src/data/sales.ts`), the form saves the request and opens the site already built for it. HeySegment does not know a business's current web address, so each one is added there by hand. With pictures in `before` and `after` (screenshots 1280 by 853, uploaded as JPEG with `--force`), its link opens on a before and after slider and its email shows both.
- Only preview sites on `previewHost` can be shown, so nobody can use the page to frame another website.
- With a link, the top of the page and the "See it before you buy" card both show that business's own homepage. On a phone the top one shows its phone layout.
- Without a link, the page shows four sample trades. Their pictures are AI made photos inside made up websites, and the page says so.
- The preview is live: push a change to a business's site and its sales link shows it.
- Forms inside the preview are real and save entries to that site.
- Opened without a link, the page asks for a website and an email instead of showing a preview. Those requests save as `previewRequest` entries on this site. Each one is emailed to the agency (`heysegment sites submissions email recipients list previewRequest`).
- `emails/customer.ts` holds the emails for the business that asked: its finished homepage, or that we are making it. The function `emailHomepage` (`.backend-functions/`) sends them through Mailgun with the secret `MAILGUN_SENDING_KEY`. `bun run email` gives it its copy. It is a draft, and the site can't be pushed before it is published.
- That email's design is `emails/request.ts`. It says when a site in `prebuilt` is already finished, so after changing the design or that list, run `bun run email`, then `heysegment sites submissions email template push previewRequest`.

```bash
bun install
bun run build
heysegment sites validate
heysegment sites push -m "what changed"
```
