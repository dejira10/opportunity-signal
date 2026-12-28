/** "Show me my homepage": saves the request as a previewRequest entry, emails them, then opens their site if it is already built. */
import { emailHomepage, previewRequest } from "@/heysegment/client";
import { cleanName, domainOf, readyKey, salesLink, siteIdOf } from "@/lib/link";

/** The sales link of the site already built for this web address, or null. */
const readyLink = async (website: string): Promise<string | null> => {
  try {
    const response = await fetch(`/ready/${await readyKey(domainOf(website))}.json`);
    if (!response.ok) return null;
    const found: { site?: string; name?: string } = await response.json();
    const site = siteIdOf(found.site ?? "");
    return site ? salesLink(location.origin, site, cleanName(found.name ?? "")) : null;
  } catch {
    return null;
  }
};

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
    const [result, ready] = await Promise.all([previewRequest.submit({ website, email }), readyLink(website)]);
    // The email is extra: a slow or failed one never holds up or changes what they see here.
    if (result.ok) await Promise.race([emailHomepage.call({ website, email }), new Promise((done) => setTimeout(done, 4000))]);
    sending = false;
    if (ready) {
      location.href = ready;
      return;
    }
    if (!result.ok) return say("That didn't go through. Please try again in a minute.");
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
}
