/**
 * The quote quiz: the copy in the hero and the copy in the pop up.
 *
 * Each copy keeps its own answers. An answer moves on by itself; Back steps
 * back. A button that already knows the service or the town (`data-quiz-open`
 * with `data-quiz-service` / `data-quiz-area`) opens the pop up with that
 * answer set and its question skipped; the answer is still sent. Once one
 * copy is sent, every copy on the page shows the thank you.
 */
import { quizLead } from "@/heysegment/client";

const ORDER = ["service", "problem", "size", "timing", "area", "contact"] as const;
type StepKey = (typeof ORDER)[number];
type QuestionKey = Exclude<StepKey, "contact">;
type FieldKey = "firstName" | "phone" | "email";
type Submission = Parameters<typeof quizLead.submit>[0];

const FIELDS: readonly FieldKey[] = ["firstName", "phone", "email"];
const isQuestion = (key: string): key is QuestionKey => key !== "contact" && (ORDER as readonly string[]).includes(key);
const isField = (key: unknown): key is FieldKey => (FIELDS as readonly unknown[]).includes(key);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const problemWith = (field: FieldKey, value: string): string => {
  if (field === "firstName") return value === "" ? "Please add your first name." : "";
  if (field === "phone") {
    if (value === "") return "Please add your phone number.";
    const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    return /^[\d\s().+-]+$/.test(value) && digits.length === 10 ? "" : "Please add all 10 digits, area code first.";
  }
  if (value === "") return "Please add your email.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "" : "Please check your email. It should look like name@example.com.";
};

class Quiz {
  readonly answers = new Map<QuestionKey, string>();
  private preset = new Set<QuestionKey>();
  private at: StepKey = "service";
  private from = "Hero quiz";
  private sending = false;
  private pending = 0;

  constructor(
    readonly root: HTMLElement,
    private readonly onSent: (name: string, by: Quiz) => void,
  ) {
    root.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const answer = event.target.closest<HTMLElement>("[data-quiz-answer]");
      if (answer) return this.choose(answer);
      if (event.target.closest("[data-quiz-back]")) this.back();
    });
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      void this.send();
    });
    // Once a field has shown a problem, it clears as soon as it is fixed.
    this.form.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement && isField(event.target.name) && event.target.getAttribute("aria-invalid") === "true") this.check(event.target.name);
    });
  }

  private find<T extends Element>(selector: string): T {
    const found = this.root.querySelector<T>(selector);
    if (!found) throw new Error(`Quiz is missing ${selector}`);
    return found;
  }
  private get form() { return this.find<HTMLFormElement>("form[data-quiz-step='contact']"); }
  private step(key: string) { return this.find<HTMLElement>(`[data-quiz-step="${key}"]`); }
  private get steps(): StepKey[] { return ORDER.filter((key) => key === "contact" || !this.preset.has(key)); }

  /** Start from a button that may already know an answer or two. */
  open(from: string, preset: Partial<Record<QuestionKey, string>>) {
    const keys = Object.keys(preset).filter(isQuestion);
    const same = keys.length === this.preset.size && keys.every((key) => this.preset.has(key) && this.answers.get(key) === preset[key]);
    this.from = from;
    if (!same) {
      this.answers.clear();
      this.preset = new Set(keys);
      for (const key of keys) this.answers.set(key, preset[key] ?? "");
      this.at = this.steps[0] ?? "contact";
    }
    this.show("none", true);
  }

  private choose(button: HTMLElement) {
    if (this.pending !== 0) return;
    const key = this.at;
    const value = button.dataset.quizAnswer;
    if (!isQuestion(key) || value === undefined) return;
    this.answers.set(key, value);
    this.mark(key);
    // Long enough to see which one was picked.
    this.pending = window.setTimeout(() => {
      this.pending = 0;
      const next = this.steps[this.steps.indexOf(key) + 1];
      if (next !== undefined) this.go(next, "forward");
    }, reduced() ? 0 : 160);
  }

  private back() {
    const previous = this.steps[this.steps.indexOf(this.at) - 1];
    if (previous !== undefined && !this.sending) this.go(previous, "back");
  }

  private go(key: StepKey, direction: "forward" | "back") {
    this.at = key;
    this.show(direction, true);
  }

  private mark(key: QuestionKey) {
    for (const option of this.step(key).querySelectorAll<HTMLElement>("[data-quiz-answer]")) {
      option.setAttribute("aria-pressed", String(option.dataset.quizAnswer === this.answers.get(key)));
    }
  }

  private show(direction: "forward" | "back" | "none", focus: boolean) {
    const steps = this.steps;
    const index = steps.indexOf(this.at);
    for (const el of this.root.querySelectorAll<HTMLElement>("[data-quiz-step]")) {
      el.hidden = el.dataset.quizStep !== this.at;
      el.classList.remove("is-entering", "is-entering-back");
    }
    const current = this.step(this.at);
    if (direction !== "none") {
      void current.offsetWidth;
      current.classList.add(direction === "forward" ? "is-entering" : "is-entering-back");
    }
    if (isQuestion(this.at)) this.mark(this.at);
    this.find<HTMLElement>("[data-quiz-back]").hidden = index === 0;
    this.find("[data-quiz-count]").textContent = `Step ${index + 1} of ${steps.length}`;
    this.bar(Math.max(0.08, index / steps.length));
    if (focus) this.focusQuestion(current);
  }

  private bar(done: number) {
    this.find<HTMLElement>("[data-quiz-fill]").style.transform = `scaleX(${done})`;
    this.find("[data-quiz-bar]").setAttribute("aria-valuenow", String(Math.round(done * 100)));
  }

  private focusQuestion(step: HTMLElement) {
    step.querySelector<HTMLElement>("[data-quiz-question]")?.focus({ preventScroll: true });
    // A long step on a phone can leave the next question above the screen.
    if (this.root.closest("dialog")) {
      this.root.closest("dialog")?.scrollTo({ top: 0 });
    } else if (this.root.getBoundingClientRect().top < 80) {
      window.scrollTo({ top: window.scrollY + this.root.getBoundingClientRect().top - 96, behavior: reduced() ? "auto" : "smooth" });
    }
  }

  private input(field: FieldKey) { return this.find<HTMLInputElement>(`input[name="${field}"]`); }

  /** Focus a field that needs fixing, clear of the floating header. */
  private focusField(field: FieldKey) {
    const input = this.input(field);
    input.focus({ preventScroll: true });
    const { top, bottom } = input.getBoundingClientRect();
    if (top < 130 || bottom > window.innerHeight - 110) input.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
  }

  private setError(field: FieldKey, message: string) {
    this.find(`[data-error-for="${field}"]`).textContent = message;
    const input = this.input(field);
    if (message === "") input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
  }

  private check(field: FieldKey): boolean {
    const message = problemWith(field, this.input(field).value.trim());
    this.setError(field, message);
    return message === "";
  }

  private async send() {
    if (this.sending) return;
    const failure = this.find("[data-quiz-failure]");
    failure.textContent = "";
    const bad = FIELDS.filter((field) => !this.check(field));
    if (bad[0] !== undefined) return this.focusField(bad[0]);

    const submit = this.find<HTMLButtonElement>("[data-quiz-submit]");
    const label = this.find("[data-quiz-submit-label]");
    const name = this.input("firstName").value.trim();
    this.sending = true;
    submit.disabled = true;
    label.textContent = "Sending";
    const result = await quizLead.submit({
      ...Object.fromEntries(this.answers),
      firstName: name,
      phone: this.input("phone").value.trim(),
      email: this.input("email").value.trim(),
      smsConsent: this.find<HTMLInputElement>('input[name="smsConsent"]').checked,
      page: window.location.pathname.slice(0, 200),
      button: this.from.slice(0, 120),
    } as Submission);
    this.sending = false;
    submit.disabled = false;
    label.textContent = "Get my free quote";
    if (result.ok) return this.onSent(name, this);

    if (result.error.kind === "invalid") {
      const fields = result.error.issues.map((issue) => issue.path[0]).filter(isField);
      for (const field of fields) this.setError(field, field === "email" ? "Please check your email." : field === "phone" ? "Please check your phone number." : "Please check your name.");
      if (fields[0] !== undefined) return this.focusField(fields[0]);
    }
    failure.textContent = "That did not go through. Please try again, or call us at (865) 297-8965.";
  }

  thanks(name: string, focus: boolean) {
    for (const el of this.root.querySelectorAll<HTMLElement>("[data-quiz-step]")) el.hidden = el.dataset.quizStep !== "thanks";
    this.find<HTMLElement>("[data-quiz-back]").hidden = true;
    this.find("[data-quiz-count]").textContent = "All done";
    this.bar(1);
    this.find("[data-quiz-thanks-name]").textContent = `Thank you, ${name}.`;
    if (!focus) return;
    if (!reduced()) this.step("thanks").classList.add("is-entering");
    this.focusQuestion(this.step("thanks"));
  }
}

let sentTo: string | null = null;
const quizzes: Quiz[] = [];
const sent = (name: string, by: Quiz) => {
  sentTo = name;
  for (const quiz of quizzes) quiz.thanks(name, quiz === by);
};
for (const root of document.querySelectorAll<HTMLElement>("[data-quiz]")) quizzes.push(new Quiz(root, sent));

const dialog = document.querySelector<HTMLDialogElement>("[data-quiz-dialog]");
const popup = quizzes.find((quiz) => quiz.root.dataset.quiz === "popup");
if (dialog && popup) {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const opener = event.target.closest<HTMLElement>("[data-quiz-open]");
    if (!opener) return;
    const { quizService, quizArea, quizFrom } = opener.dataset;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
    if (sentTo !== null) popup.thanks(sentTo, true);
    else popup.open(quizFrom ?? "Quote button", { ...(quizService ? { service: quizService } : {}), ...(quizArea ? { area: quizArea } : {}) });
  });
  dialog.addEventListener("click", (event) => {
    // A click on the dimmed page around the card, or on the close button.
    if (event.target === dialog || (event.target instanceof Element && event.target.closest("[data-quiz-close]"))) dialog.close();
  });
  dialog.addEventListener("close", () => document.documentElement.classList.remove("overflow-hidden"));
}
