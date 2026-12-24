/**
 * Numbers that count up the first time they are seen. The page is written
 * with the final number, so without JavaScript, or under reduced motion, it
 * is simply there.
 */
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const numbers = document.querySelectorAll<HTMLElement>("[data-count-to]");

if (!still && "IntersectionObserver" in window) {
  const run = (el: HTMLElement) => {
    const end = Number(el.dataset.countTo);
    const decimals = Number(el.dataset.countDecimals ?? 0);
    const from = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - from) / 1300, 1);
      el.textContent = (end * (1 - (1 - t) ** 3)).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        observer.unobserve(entry.target);
        run(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  for (const el of numbers) observer.observe(el);
}
