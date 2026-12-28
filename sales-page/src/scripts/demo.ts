/** The sample websites: the before and after slider, and the trade choices, which also fill in the sample email. */
const all = <T extends HTMLElement>(selector: string) => document.querySelectorAll<T>(selector);
/* On the document, because a business's own slider is added later (sales.ts). */
document.addEventListener("input", ({ target }) => {
  if (target instanceof HTMLInputElement && target.matches("[data-slide]")) target.closest<HTMLElement>("[data-compare]")?.style.setProperty("--x", `${target.value}%`);
});

document.querySelector("[data-trades]")?.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const { trade: data = "{}" } = event.target.dataset;
  const trade: Record<string, string> = JSON.parse(data);
  for (const image of all<HTMLImageElement>("[data-shot]")) {
    const side = image.dataset.shot ?? "";
    image.src = trade[side] ?? "";
    image.alt = `${side === "after" ? "New" : "Old"} sample website, ${trade.name}`;
  }
  for (const spot of all("[data-put]")) spot.textContent = trade[spot.dataset.put ?? ""] ?? "";
});

/* How many jobs bring in what the website costs. */
const jobs = document.querySelector<HTMLElement>("[data-jobs]");
jobs?.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const value = Number(event.target.value);
  const count = Math.ceil(Number(jobs.dataset.cost) / value);
  const put = (selector: string, text: string) => {
    for (const spot of all(selector)) spot.textContent = text;
  };
  put("[data-jobs-count]", count === 1 ? "1 job" : `${count} jobs`);
  put("[data-jobs-line]", count === 1 ? `at $${value.toLocaleString("en-US")} brings in` : `at $${value.toLocaleString("en-US")} each bring in`);
});
