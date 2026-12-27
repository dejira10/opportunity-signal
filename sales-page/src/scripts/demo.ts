/** The visualizer demo: the before and after slider, and the siding choices, which also fill in the sample email. */
const compare = document.querySelector<HTMLElement>("[data-compare]");
const slide = document.querySelector<HTMLInputElement>("[data-slide]");
slide?.addEventListener("input", () => compare?.style.setProperty("--x", `${slide.value}%`));

document.querySelector("[data-sidings]")?.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const { src = "", name = "", windows = "" } = event.target.dataset;
  for (const image of document.querySelectorAll<HTMLImageElement>("[data-siding-image], [data-mail-image]")) image.src = src;
  document.querySelector("[data-siding-image]")?.setAttribute("alt", `The house with new siding, ${name}`);
  const put = (selector: string, text: string) => {
    const spot = document.querySelector(selector);
    if (spot) spot.textContent = text;
  };
  put("[data-mail-siding]", name);
  put("[data-mail-windows]", windows);
});
