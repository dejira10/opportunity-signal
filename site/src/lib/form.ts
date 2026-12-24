/** Plain checks and error lines, shared by the quote quiz and the contact form. */

/** A US number: ten digits, with or without the leading 1. */
export const phoneProblem = (value: string): string | null => {
  if (value === "") return "Please add a phone number";
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return digits.length === 10 ? null : "That needs 10 digits";
};

export const emailProblem = (value: string): string | null => {
  if (value === "") return "Please add your email";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? null : "That email looks off. Try name@example.com";
};

export const clearErrors = (form: HTMLFormElement): void => {
  form.querySelectorAll<HTMLElement>("[data-error]").forEach((el) => (el.textContent = ""));
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
};

/** Writes each problem under its field and focuses the first. True when there is none. */
export const showErrors = (form: HTMLFormElement, problems: Record<string, string | null>): boolean => {
  let first: HTMLElement | null = null;
  // In the order the fields sit on screen.
  form.querySelectorAll<HTMLElement>("input[name], textarea[name]").forEach((input) => {
    const name = input.getAttribute("name") ?? "";
    const problem = problems[name];
    if (!problem) return;
    const line = form.querySelector<HTMLElement>(`[data-error="${name}"]`);
    if (line) line.textContent = problem;
    input.setAttribute("aria-invalid", "true");
    first ??= input;
  });
  (first as HTMLElement | null)?.focus();
  return first === null;
};
