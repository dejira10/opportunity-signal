# Sales page

One page that sells any preview website. The link decides which site it shows and whose name is on it.
Hosted on Heysegment (site `WEGEJ60RNDPX`), kept out of search.

    /?site=<12 character site id>&name=<business name>

Make links at `/make-link`: paste the preview address, type the business name, copy.

## What to change, and where

Everything is in `src/data/sales.ts`: brand, price, hosting price, what is included, steps, questions.

- `paymentLink`: a Stripe Payment Link. The site id is added as `client_reference_id`, so each payment says which website it is for.
- `bookingLink`: a Calendly or other booking link. The site id is added as `utm_content`.
- `offer.sold`: add 1 after each sale. The pay button goes away at 20 sales or on `offer.ends`.

While a link is empty, its button says it is not connected yet.

## Good to know

- Only preview sites on `previewHost` can be shown, so nobody can use the page to frame another website.
- The preview is live: push a change to a business's site and its sales link shows it.
- Forms inside the preview are real and save entries to that site.

```bash
bun install
bun run build
heysegment sites validate
heysegment sites push -m "what changed"
```
