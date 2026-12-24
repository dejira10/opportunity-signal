/** The checks both forms make before anything is sent, and how they show what is wrong. */
export const checkName = (value: string, message: string): string | null => (value === "" ? message : null);

export const checkPhone = (value: string): string | null => {
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (value === "") return "Please enter your phone number.";
  return digits.length === 10 ? null : "Please enter all 10 digits.";
};

export const checkEmail = (value: string, required: boolean): string | null => {
  if (value === "") return required ? "Please enter your email." : null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? null : "Please check your email. It should look like name@example.com.";
};

/** Writes each field's message (null clears it), focuses the first one that is wrong, and says whether all passed. */
export const showErrors = (form: HTMLFormElement, errors: Record<string, string | null>, focus = true): boolean => {
  let first: HTMLElement | null = null;
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements.namedItem(name);
    const note = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (!(field instanceof HTMLElement) || !note) continue;
    note.textContent = message ?? "";
    note.hidden = message === null;
    if (message === null) field.removeAttribute("aria-invalid");
    else {
      field.setAttribute("aria-invalid", "true");
      first ??= field;
    }
  }
  if (focus) first?.focus();
  return first === null;
};
