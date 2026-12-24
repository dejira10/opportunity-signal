/** `[data-count-up="4.9"]`: counts from zero to the number once, when it scrolls into view. */
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const targets = [...document.querySelectorAll<HTMLElement>("[data-count-up]")];
if (!reduced && targets.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
      observer.unobserve(entry.target);
      const el = entry.target;
      const end = Number(el.dataset.countUp);
      const places = (el.dataset.countUp?.split(".")[1] ?? "").length;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        el.textContent = (end * (1 - (1 - t) ** 3)).toFixed(places);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  targets.forEach((el) => observer.observe(el));
}
