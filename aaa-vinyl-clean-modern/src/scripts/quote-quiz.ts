/**
 * The quote quiz: the hero's card and the pop up (components/quote/).
 *
 * Every copy runs on its own until one is sent; then all of them show the
 * thank you, so nobody is asked twice. A quote button can open the pop up with
 * a service or a town already answered: that question is skipped and its
 * answer still goes with the lead.
 */
import { quizLead } from "@/heysegment/client";
import { checkEmail, checkName, checkPhone, showErrors } from "@/scripts/form-checks";

type Question = "service" | "property" | "timing" | "town";
type Step = Question | "contact";
type Answers = Partial<Record<Question, string>>;
type Lead = Parameters<typeof quizLead.submit>[0];

const STEPS: Step[] = ["service", "property", "timing", "town", "contact"];
const isQuestion = (step: Step): step is Question => step !== "contact";
const FAILED = "That did not go through. Please try again, or call us and we'll take it from there.";

let sentName: string | null = null;

class Quiz {
  private answers: Answers = {};
  private steps: Step[] = STEPS;
  private at = 0;
  private from: string;
  private busy = false;

  constructor(private root: HTMLElement) {
    this.from = root.dataset.quizPlace === "popup" ? "Quote button" : "Hero quiz";
    root.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const answer = event.target.closest<HTMLElement>("[data-quiz-answer]");
      if (answer) this.choose(answer);
      if (event.target.closest("[data-quiz-back]")) this.go(this.at - 1);
    });
    const form = this.find<HTMLFormElement>("[data-quiz-form]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void this.send(form);
    });
    // An error goes away as soon as the field is touched again.
    form.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement) showErrors(form, { [event.target.name]: null }, false);
    });
  }

  private find<T extends HTMLElement>(selector: string): T {
    const found = this.root.querySelector<T>(selector);
    if (!found) throw new Error(`The quote quiz has no ${selector}`);
    return found;
  }

  /** Start over for a button, with what that button already says. */
  open(from: string, preset: Answers) {
    if (sentName !== null) return this.thank(sentName, true);
    this.from = from;
    this.answers = { ...preset };
    this.steps = STEPS.filter((step) => !isQuestion(step) || preset[step] === undefined);
    for (const button of this.root.querySelectorAll("[data-quiz-answer]")) button.setAttribute("aria-pressed", "false");
    const known = [preset.service, preset.town].filter((value) => value !== undefined);
    this.find("[data-quiz-preset]").hidden = known.length === 0;
    this.find("[data-quiz-preset-text]").textContent = known.join(" in ");
    this.at = 0;
    this.paint(0);
  }

  private choose(button: HTMLElement) {
    const step = this.steps[this.at];
    if (step === undefined || !isQuestion(step)) return;
    this.answers[step] = button.dataset.quizAnswer ?? "";
    for (const other of button.parentElement?.children ?? []) other.setAttribute("aria-pressed", String(other === button));
    this.go(this.at + 1);
  }

  private go(to: number) {
    if (to < 0 || to >= this.steps.length || to === this.at) return;
    const direction = Math.sign(to - this.at);
    this.at = to;
    this.paint(direction);
  }

  private paint(direction: number) {
    const current = this.steps[this.at];
    for (const step of this.root.querySelectorAll<HTMLElement>("[data-quiz-step]")) {
      const on = step.dataset.quizStep === current;
      step.hidden = !on;
      if (!on) continue;
      step.removeAttribute("data-quiz-animate");
      if (direction !== 0) {
        step.style.setProperty("--quiz-from", `${direction * 24}px`);
        void step.offsetWidth;
        step.setAttribute("data-quiz-animate", "");
      }
      // The new question is read out, and Tab carries on from it.
      step.querySelector<HTMLElement>("[data-quiz-question]")?.focus({ preventScroll: true });
      if (direction !== 0) this.keepInView();
    }
    const now = this.at + 1;
    const total = this.steps.length;
    this.find("[data-quiz-fill]").style.transform = `scaleX(${now / total})`;
    this.find("[data-quiz-count]").textContent = `Step ${now} of ${total}`;
    const bar = this.find("[data-quiz-bar]");
    bar.setAttribute("aria-valuemax", String(total));
    bar.setAttribute("aria-valuenow", String(now));
    bar.setAttribute("aria-valuetext", `Step ${now} of ${total}`);
    this.find("[data-quiz-back]").hidden = this.at === 0;
  }

  /** A shorter step can leave the card's top above a phone's screen: bring it back. */
  private keepInView() {
    const top = this.root.getBoundingClientRect().top;
    if (top < 0) this.root.scrollIntoView({ block: "start" });
  }

  private async send(form: HTMLFormElement) {
    if (this.busy) return;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const contact = { firstName: text("firstName"), phone: text("phone"), email: text("email") };
    const ok = showErrors(form, {
      firstName: checkName(contact.firstName, "Please enter your first name."),
      phone: checkPhone(contact.phone),
      email: checkEmail(contact.email, true),
    });
    if (!ok) return;

    const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
    const words = this.find("[data-quiz-submit-text]");
    const status = this.find("[data-quiz-status]");
    const label = words.textContent;
    this.busy = true;
    if (button) button.disabled = true;
    words.textContent = "Sending";
    status.hidden = true;

    const lead = {
      ...this.answers,
      ...contact,
      smsConsent: data.get("smsConsent") !== null,
      page: location.pathname,
      button: this.from.slice(0, 120),
    } as Lead; // The answers are the buttons' own words, which are the schema's options.
    const sent = await quizLead.submit(lead).catch(() => null);

    this.busy = false;
    if (button) button.disabled = false;
    words.textContent = label;
    if (sent?.ok) {
      sentName = contact.firstName;
      for (const quiz of quizzes) quiz.thank(contact.firstName, quiz === this);
      return;
    }
    status.textContent = FAILED;
    status.hidden = false;
  }

  thank(name: string, focus: boolean) {
    this.find("[data-quiz-main]").hidden = true;
    const thanks = this.find("[data-quiz-thanks]");
    thanks.hidden = false;
    const title = this.find("[data-quiz-thanks-title]");
    title.textContent = `Thanks, ${name}. We got your request.`;
    if (!focus) return;
    thanks.setAttribute("data-quiz-animate", "");
    title.focus({ preventScroll: true });
    this.keepInView();
  }
}

const quizzes = [...document.querySelectorAll<HTMLElement>("[data-quiz]")].map((root) => new Quiz(root));

// ── The pop up ──
const dialog = document.querySelector<HTMLDialogElement>("[data-quote-dialog]");
const popup = quizzes[[...document.querySelectorAll("[data-quiz]")].findIndex((root) => root.closest("[data-quote-dialog]"))];

if (dialog && popup) {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const opener = event.target.closest<HTMLElement>("[data-quote-open]");
    if (!opener) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    dialog.scrollTop = 0;
    popup.open(opener.dataset.quoteFrom ?? "Quote button", {
      ...(opener.dataset.quoteService ? { service: opener.dataset.quoteService } : {}),
      ...(opener.dataset.quoteTown ? { town: opener.dataset.quoteTown } : {}),
    });
  });
  dialog.addEventListener("click", (event) => {
    const onBackdrop = event.target === dialog;
    if (onBackdrop || (event.target instanceof Element && event.target.closest("[data-quote-close]"))) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
  });
}
