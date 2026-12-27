/** Fills the sales page in from its link, sizes the preview, and sends the two buttons on. */
import { sales } from "@/data/sales";
import { cleanName, previewUrl, siteIdOf } from "@/lib/link";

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
if (name) {
  const lead = find("[data-name-lead]");
  const rest = find("[data-headline]");
  if (lead && rest) {
    lead.textContent = `${name}, `;
    rest.textContent = "your new website is ready";
  }
  document.title = `${name}: your new website | ${sales.brand}`;
}

/* The preview, live in a frame. A computer view is laid out 1280 wide and scaled to fit. */
const stage = find("[data-stage]");
const frame = find<HTMLIFrameElement>("[data-frame]");
if (site && stage && frame) {
  document.body.dataset.site = "shown";
  frame.src = previewUrl(site);
  if (name) frame.title = `The new website for ${name}`;
  const full = find<HTMLAnchorElement>("[data-full]");
  if (full) full.href = previewUrl(site);

  let view = "computer";
  const fit = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    const small = w < 600;
    const width = small ? w : view === "phone" ? 390 : Math.max(1280, w);
    const scale = Math.min(1, w / width);
    Object.assign(frame.style, { width: `${width}px`, height: `${h / scale}px`, transform: `scale(${scale})`, left: `${Math.max(0, (w - width * scale) / 2)}px` });
  };
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-view]"))
    button.addEventListener("click", () => {
      view = button.dataset.view ?? view;
      for (const other of document.querySelectorAll("[data-view]")) other.setAttribute("aria-pressed", String(other === button));
      fit();
    });
  new ResizeObserver(fit).observe(stage);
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
