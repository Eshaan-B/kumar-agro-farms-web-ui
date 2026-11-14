import { SITE } from '../config/site.config';

/** Normalises user-entered numbers so spaces, dashes or brackets in the config never break links. */
const digits = (value: string): string => value.replace(/\D/g, '');

export const telHref = (): string => `tel:+${digits(SITE.contact.phoneHref)}`;

export const e164 = (): string => `+${digits(SITE.contact.phoneHref)}`;

export const whatsappUrl = (): string =>
  `https://wa.me/${digits(SITE.contact.whatsappNumber)}?text=${encodeURIComponent(SITE.contact.whatsappMessage)}`;

export const mailtoHref = (): string => `mailto:${SITE.contact.email}`;
