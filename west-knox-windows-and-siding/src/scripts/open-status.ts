/**
 * "Open now" chips: every `[data-open-status]` says whether the office is
 * open, from the business's own hours in Knoxville time. Without JavaScript
 * the chip keeps its written text, the weekday hours.
 */
import { business } from "@/data/business";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** Closed all day, as MM/DD. */
const CLOSED = ["12/25"];

const clock = (time: string): string => {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}${m === 0 ? "" : `:${String(m).padStart(2, "0")}`} ${h < 12 ? "AM" : "PM"}`;
};
const minutes = (time: string): number => {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return h * 60 + m;
};
const read = (at: Date) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(at)
      .map((part) => [part.type, part.value]),
  );
  const day = DAYS.indexOf(parts["weekday"] ?? "");
  const closed = CLOSED.includes(`${parts["month"]}/${parts["day"]}`);
  const slot = closed ? undefined : business.hours.find((hours) => (hours.days as readonly number[]).includes(day) && hours.opens !== null);
  return { day, slot, now: Number(parts["hour"]) * 60 + Number(parts["minute"]) };
};

export const openStatus = (at: Date): { open: boolean; text: string } => {
  const today = read(at);
  if (today.slot?.opens && today.slot.closes) {
    if (today.now >= minutes(today.slot.opens) && today.now < minutes(today.slot.closes)) return { open: true, text: `Open now until ${clock(today.slot.closes)}` };
    if (today.now < minutes(today.slot.opens)) return { open: false, text: `Closed now. Opens today at ${clock(today.slot.opens)}` };
  }
  for (let ahead = 1; ahead <= 7; ahead += 1) {
    const next = read(new Date(at.getTime() + ahead * 86_400_000));
    if (next.slot?.opens) return { open: false, text: `Closed now. Opens ${ahead === 1 ? "tomorrow" : DAYS[next.day]} at ${clock(next.slot.opens)}` };
  }
  return { open: false, text: "Closed now" };
};

const chips = document.querySelectorAll<HTMLElement>("[data-open-status]");
const paint = () => {
  const status = openStatus(new Date());
  for (const chip of chips) {
    const text = chip.querySelector("[data-open-text]");
    if (text) text.textContent = status.text;
    chip.toggleAttribute("data-open", status.open);
  }
};
if (chips.length > 0) {
  paint();
  window.setInterval(paint, 60_000);
}
