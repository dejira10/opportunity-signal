/** "Show me my homepage": saves the request as a previewRequest entry. */
import { previewRequest } from "@/heysegment/client";

const form = document.querySelector<HTMLFormElement>("[data-ask]");
const error = document.querySelector<HTMLElement>("[data-ask-error]");
const thanks = document.querySelector<HTMLElement>("[data-ask-thanks]");
if (form && error && thanks) {
  const input = (name: string) => form.querySelector<HTMLInputElement>(`[name=${name}]`);
  const say = (text: string, field?: HTMLInputElement | null) => {
    error.textContent = text;
    error.hidden = text === "";
    for (const one of form.querySelectorAll("input")) one.toggleAttribute("aria-invalid", one === field);
    field?.focus();
  };
  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    const website = input("website")?.value.trim() ?? "";
    const email = input("email")?.value.trim() ?? "";
    if (!/^\S+\.\S{2,}$/.test(website)) return say("Add your website, like yourcompany.com.", input("website"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say("Check your email address.", input("email"));
    say("");
    sending = true;
    const result = await previewRequest.submit({ website, email });
    sending = false;
    if (!result.ok) return say("That didn't go through. Please try again in a minute.");
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
}
