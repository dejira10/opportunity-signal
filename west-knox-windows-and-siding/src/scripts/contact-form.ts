/** The call back form at the bottom of the page, sent with the site's generated client. */
import { contactForm } from "@/heysegment/client";

type Field = "name" | "phone" | "email";
const FIELDS: readonly Field[] = ["name", "phone", "email"];
const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
const thanks = document.querySelector<HTMLElement>("[data-contact-thanks]");

if (form && thanks) {
  const valueOf = (name: string): string => String(new FormData(form).get(name) ?? "").trim();
  const inputOf = (field: Field) => form.querySelector<HTMLInputElement>(`input[name="${field}"]`);
  const show = (field: Field, message: string) => {
    const slot = form.querySelector(`[data-contact-error="${field}"]`);
    if (slot) slot.textContent = message;
    if (message === "") inputOf(field)?.removeAttribute("aria-invalid");
    else inputOf(field)?.setAttribute("aria-invalid", "true");
  };
  const check = (field: Field): boolean => {
    const value = valueOf(field);
    let message = "";
    if (field === "name" && value === "") message = "Please add your name.";
    if (field === "phone") {
      const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
      if (value === "") message = "Please add your phone number.";
      else if (!/^[\d\s().+-]+$/.test(value) || digits.length !== 10) message = "Please add all 10 digits, area code first.";
    }
    if (field === "email" && value !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Please check your email, or leave it empty.";
    show(field, message);
    return message === "";
  };
  form.addEventListener("input", (event) => {
    const field = FIELDS.find((name) => event.target instanceof HTMLInputElement && event.target.name === name);
    if (field && inputOf(field)?.getAttribute("aria-invalid") === "true") check(field);
  });

  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    const failure = form.querySelector("[data-contact-failure]");
    if (failure) failure.textContent = "";
    const bad = FIELDS.filter((field) => !check(field));
    if (bad[0]) {
      const input = inputOf(bad[0]);
      input?.focus({ preventScroll: true });
      input?.scrollIntoView({ block: "center" });
      return;
    }

    const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
    sending = true;
    if (button) button.disabled = true;
    const email = valueOf("email");
    const note = valueOf("note");
    const result = await contactForm.submit({
      name: valueOf("name"),
      phone: valueOf("phone"),
      ...(email === "" ? {} : { email }),
      ...(note === "" ? {} : { note }),
      page: window.location.pathname.slice(0, 200),
    });
    sending = false;
    if (button) button.disabled = false;
    if (result.ok) {
      form.hidden = true;
      thanks.hidden = false;
      thanks.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
      return;
    }
    if (failure) failure.textContent = "That did not go through. Please try again, or call us at (865) 297-8965.";
  });
}
