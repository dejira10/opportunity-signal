/**
 * Links derived from the business's contact details, computed once.
 */
import { business } from "@/data/business";

/** `tel:` link for a US phone number: digits only, US country code. */
export const telHref = (phone: string): string => "tel:+1" + phone.replace(/\D/g, "");

/** `tel:` link for the business phone. */
export const phoneHref = telHref(business.phone);

/** `sms:` link for the business phone: "Text us". */
export const smsHref = "sms:+1" + business.phone.replace(/\D/g, "");

export const mailtoHref = `mailto:${business.email}`;

/** Google Maps directions to an address (the business's own by default). */
export const directionsHref = (address: string = business.address.full): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
