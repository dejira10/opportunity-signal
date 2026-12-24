/** Links derived from the business's contact details, computed once. */
import { business } from "@/data/business";

/** `tel:` link for the business phone: digits only, US country code. */
export const phoneHref = "tel:+1" + business.phone.replace(/\D/g, "");

export const mailtoHref = `mailto:${business.email}`;

/** Google Maps directions to the office. */
export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.address.full}`)}`;
