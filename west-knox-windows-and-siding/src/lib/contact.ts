/** Links derived from the business's contact details, computed once. */
import { business } from "@/data/business";

/** `tel:` link for a US phone number: digits only, US country code. */
export const telHref = (phone: string): string => "tel:+1" + phone.replace(/\D/g, "");

/** `tel:` link for the business phone. */
export const phoneHref = telHref(business.phone);
