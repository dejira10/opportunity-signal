/** Fills the sales page in from its link, and sends the pay and book buttons on. */
import { sales } from "@/data/sales";
import { cleanName, findReady, previewUrl, siteIdOf } from "@/lib/link";

const params = new URLSearchParams(location.search);
const site = siteIdOf(params.get("site") ?? "");
const name = cleanName(params.get("name") ?? "");
const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);

/* The offer closes by itself. */
const { spots, sold, ends } = sales.offer;
const offerOpen = () => sold < spots && Date.now() < Date.parse(ends);
document.body.dataset.offer = offerOpen() ? "open" : "closed";
const left = find("[data-left]");
if (left && sold > 0) left.textContent = ` ${spots - sold} left.`;

/* Whose website it is. textContent only: the name comes from the address bar. */
if (site) document.body.dataset.site = "shown";
if (site && name) {
  for (const spot of document.querySelectorAll("[data-name]")) spot.textContent = name;
  document.title = `A new website for ${name} | ${sales.brand}`;
}

/* Their homepage, live: a picture of it at 1280 wide, scaled to its box. The "phone" box shows the
   phone layout instead when it is itself phone sized. Every link to it opens it full size.
   At the top, a before and after takes its place when there is a picture of the website they have now. */
const compare = async (id: string): Promise<void> => {
  const real = find<HTMLTemplateElement>("[data-real]");
  const found = await findReady(id);
  if (!real || !found?.before || !found.after) return;
  const slider = real.content.cloneNode(true) as DocumentFragment;
  for (const image of slider.querySelectorAll<HTMLImageElement>("[data-side]")) image.src = (image.dataset.side === "before" ? found.before : found.after) ?? "";
  find("[data-stage=phone]")?.replaceWith(slider);
  find("[data-real-note]")?.removeAttribute("hidden");
  find("[data-live-note]")?.setAttribute("hidden", "");
};
if (site) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-site-link]")) link.href = previewUrl(site);
  void compare(site).then(() => {
    for (const stage of document.querySelectorAll<HTMLElement>("[data-stage]")) {
      const frame = stage.querySelector<HTMLIFrameElement>("[data-frame]");
      if (!frame) continue;
      new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = stage;
        const wide = stage.dataset.stage === "phone" && w < 520 ? 390 : 1280;
        const scale = w / wide;
        Object.assign(frame.style, { width: `${wide}px`, height: `${h / scale}px`, transform: `scale(${scale})` });
      }).observe(stage);
      frame.src = previewUrl(site);
    }
  });
}

/* Pay and book. The site's id goes along, so a payment or a booking says which website it is for. */
const LINKS = {
  pay: { url: sales.paymentLink, tag: "client_reference_id", missing: "Draft page: online payment is not connected yet." },
  book: { url: sales.bookingLink, tag: "utm_content", missing: "Draft page: the booking calendar is not connected yet." },
};
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-go]"))
  button.addEventListener("click", () => {
    if (button.dataset.go === "pay" && !offerOpen()) {
      document.body.dataset.offer = "closed";
      return;
    }
    const { url, tag, missing } = LINKS[button.dataset.go === "pay" ? "pay" : "book"];
    if (url) {
      const to = new URL(url);
      if (site) to.searchParams.set(tag, site);
      location.href = to.href;
      return;
    }
    const note = button.parentElement?.querySelector<HTMLElement>("[data-go-note]") ?? button.parentElement?.parentElement?.querySelector<HTMLElement>("[data-go-note]");
    if (note) {
      note.textContent = missing;
      note.hidden = false;
    }
  });
