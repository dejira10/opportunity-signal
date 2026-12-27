/**
 * The quote quiz: every copy on the page ([data-quiz]) and the pop-up.
 *
 * Picking an answer moves on by itself. A button can answer a question ahead
 * of time (data-service, data-town): the quiz skips it and still sends it.
 * The lead goes to the site's quizLead submission through the generated
 * client. When one copy is sent, every copy on the page says thank you.
 */
import { quizLead } from "@/heysegment/client";
import { QUIZ_PROPERTIES, QUIZ_SERVICES, QUIZ_TIMINGS, QUIZ_TOWNS } from "@/data/business";
import { clearErrors, emailProblem, phoneProblem, showErrors } from "@/lib/form";

const QUESTIONS = ["service", "property", "timing", "town"] as const;
type QuestionName = (typeof QUESTIONS)[number];
type StepName = QuestionName | "contact" | "thanks";
type Answers = Partial<Record<QuestionName, string>>;

interface OpenOptions {
  preset?: Answers;
  start?: QuestionName;
  from?: string;
}

interface Quiz {
  open: (options: OpenOptions) => void;
  thank: (firstName: string) => void;
}

/** `value` when it is one of `options`, typed as one. */
const pick = <T extends string>(options: readonly T[], value: string | undefined): T | undefined => options.find((option) => option === value);

const isQuestion = (value: string | undefined): value is QuestionName => QUESTIONS.some((name) => name === value);

const quizzes: Quiz[] = [];
const dialog = document.querySelector<HTMLDialogElement>("[data-quote-dialog]");

const setUp = (root: HTMLElement): Quiz => {
  const steps = new Map<string, HTMLElement>();
  root.querySelectorAll<HTMLElement>("[data-step]").forEach((el) => steps.set(el.dataset.step ?? "", el));
  const head = root.querySelector<HTMLElement>("[data-quiz-head]");
  const back = root.querySelector<HTMLButtonElement>("[data-quiz-back]");
  const bar = root.querySelector<HTMLElement>("[data-quiz-bar]");
  const progress = root.querySelector<HTMLElement>("[data-quiz-progress]");
  const count = root.querySelector<HTMLElement>("[data-quiz-count]");
  const form = root.querySelector<HTMLFormElement>("form[data-step=contact]");
  const send = root.querySelector<HTMLButtonElement>("[data-quiz-send]");
  const sendLabel = root.querySelector<HTMLElement>("[data-quiz-send-label]");
  const failed = root.querySelector<HTMLElement>("[data-quiz-failed]");

  let answers: Answers = {};
  let order: StepName[] = [...QUESTIONS, "contact"];
  let at = 0;
  let from = root.dataset.from ?? "";
  let done = false;
  let sending = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const paintAnswers = () => {
    for (const name of QUESTIONS) {
      steps.get(name)?.querySelectorAll<HTMLElement>("[data-answer]").forEach((button) => {
        button.setAttribute("aria-pressed", String(answers[name] === button.dataset.answer));
      });
    }
  };

  const show = (name: StepName, direction: "forward" | "back" | "none", focus: boolean) => {
    steps.forEach((el, key) => {
      const on = key === name;
      el.toggleAttribute("data-off", !on);
      el.inert = !on;
      el.removeAttribute("data-enter");
      if (on && direction !== "none") {
        void el.offsetWidth;
        el.setAttribute("data-enter", direction);
      }
    });
    const thanks = name === "thanks";
    if (head) {
      head.inert = thanks;
      head.classList.toggle("invisible", thanks);
      head.classList.toggle("max-lg:hidden", thanks);
    }
    if (back) back.hidden = thanks || at === 0;
    if (!thanks) {
      if (bar) bar.style.transform = `scaleX(${(at + 1) / order.length})`;
      progress?.setAttribute("aria-valuenow", String(at + 1));
      progress?.setAttribute("aria-valuemax", String(order.length));
      if (count) count.textContent = `Step ${at + 1} of ${order.length}`;
    }
    // Focus the new question, so a screen reader hears it and Tab goes to its answers.
    if (focus) {
      steps.get(name)?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
      keepInView();
    }
  };

  /** A shorter step can leave the card above the window on a phone: bring its top back under the header. */
  const keepInView = () => {
    if (dialog?.contains(root)) dialog.scrollTop = 0;
    else if (root.getBoundingClientRect().top < 72) root.scrollIntoView({ block: "start", behavior: "instant" });
  };

  const go = (to: number, direction: "forward" | "back") => {
    clearTimeout(timer);
    at = Math.max(0, Math.min(to, order.length - 1));
    const name = order[at];
    if (name) show(name, direction, true);
  };

  for (const name of QUESTIONS) {
    steps.get(name)?.querySelectorAll<HTMLButtonElement>("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => {
        answers[name] = button.dataset.answer;
        paintAnswers();
        clearTimeout(timer);
        // Long enough to see the answer light up.
        timer = setTimeout(() => go(order.indexOf(name) + 1, "forward"), 180);
      });
    });
  }

  back?.addEventListener("click", () => go(at - 1, "back"));

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || done) return;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const firstName = text("firstName");
    const phone = text("phone");
    const email = text("email");
    clearErrors(form);
    if (failed) failed.textContent = "";
    const ok = showErrors(form, {
      firstName: firstName === "" ? "Please add your first name" : null,
      phone: phoneProblem(phone),
      email: emailProblem(email),
    });
    if (!ok) return;

    const service = pick(QUIZ_SERVICES, answers.service);
    const property = pick(QUIZ_PROPERTIES, answers.property);
    const timing = pick(QUIZ_TIMINGS, answers.timing);
    const town = pick(QUIZ_TOWNS, answers.town);
    // A question with no answer: go back to it rather than send a half lead.
    const missing = (Object.entries({ service, property, timing, town }) as [QuestionName, string | undefined][]).find(([, value]) => value === undefined);
    if (missing || !service || !property || !timing || !town) {
      if (missing) go(order.indexOf(missing[0]), "back");
      return;
    }

    sending = true;
    if (send) send.disabled = true;
    if (sendLabel) sendLabel.textContent = "Sending";
    const result = await quizLead.submit({
      service,
      property,
      timing,
      town,
      firstName,
      phone,
      email,
      smsConsent: data.get("smsConsent") !== null,
      page: window.location.pathname,
      button: from.slice(0, 120),
    });
    sending = false;
    if (send) send.disabled = false;
    if (sendLabel) sendLabel.textContent = "Get my free quote";
    if (!result.ok) {
      if (failed) failed.textContent = "That did not go through. Please try again, or give us a call.";
      return;
    }
    quizzes.forEach((quiz) => quiz.thank(firstName));
    steps.get("thanks")?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    keepInView();
  });

  return {
    open: ({ preset = {}, start, from: button }) => {
      if (done) return;
      clearTimeout(timer);
      if (button) from = button;
      answers = { ...preset };
      const ask = QUESTIONS.filter((name) => preset[name] === undefined && name !== start);
      order = [...(start !== undefined && preset[start] === undefined ? [start] : []), ...ask, "contact"];
      at = 0;
      paintAnswers();
      const first = order[0];
      if (first) show(first, "none", false);
    },
    thank: (firstName) => {
      done = true;
      const spot = root.querySelector<HTMLElement>("[data-quiz-name]");
      if (spot) spot.textContent = `, ${firstName}`;
      show("thanks", "forward", false);
    },
  };
};

const byRoot = new Map<HTMLElement, Quiz>();
document.querySelectorAll<HTMLElement>("[data-quiz]").forEach((root) => {
  const quiz = setUp(root);
  quizzes.push(quiz);
  byRoot.set(root, quiz);
});

// ── The pop-up ──
if (dialog) {
  const inside = dialog.querySelector<HTMLElement>("[data-quiz]");
  const quiz = inside ? byRoot.get(inside) : undefined;
  let opener: HTMLElement | null = null;

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>("[data-quote-open]");
    if (!button || dialog.open) return;
    const { service, town, start, from } = button.dataset;
    opener = button;
    quiz?.open({
      preset: { ...(service ? { service } : {}), ...(town ? { town } : {}) },
      start: isQuestion(start) ? start : undefined,
      from,
    });
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    const heading = [...dialog.querySelectorAll<HTMLElement>("[data-step]:not([data-off]) h3")][0];
    heading?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  });

  dialog.querySelector("[data-quote-close]")?.addEventListener("click", () => dialog.close());
  // A click on the dark area around the card closes it.
  dialog.addEventListener("mousedown", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    // A button inside a menu that has closed cannot take focus back.
    // One inside a service's pop-up hands it to the card that opened that pop-up.
    const card = document.querySelector<HTMLElement>(`[data-details-open="${opener?.closest("dialog")?.id ?? ""}"]`);
    const target = opener && opener.offsetParent !== null ? opener : card;
    target?.focus({ preventScroll: true });
    opener = null;
  });
}
