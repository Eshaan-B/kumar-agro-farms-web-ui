/**
 * Central, editable business configuration for Kumar Agro Farms.
 *
 * Replace every value flagged "PLACEHOLDER" with real information, then set
 * `contact.configured` to `true`. While `configured` is `false`, contact data is
 * displayed for layout purposes only and is kept OUT of structured data (JSON-LD).
 *
 * NOTE: this file is also read by `scripts/generate-seo-files.mjs` (sitemap.xml /
 * robots.txt), so keep it free of imports.
 */
export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
  readonly locale: string;
  readonly themeColor: string;
  readonly contact: {
    readonly configured: boolean;
    readonly phoneDisplay: string;
    readonly phoneHref: string;
    readonly email: string;
    readonly location: string;
    readonly whatsappNumber: string;
    readonly whatsappMessage: string;
  };
}

export const SITE: SiteConfig = {
  name: 'Kumar Agro Farms',
  legalName: 'Kumar Agro Farms',
  tagline: 'Rooted in Nature. Growing with Purpose.',
  description:
    'Kumar Agro Farms brings together kesar (saffron), mushrooms, wheat, corn and pearls — a modern agricultural brand rooted in nature and committed to quality.',

  // PLACEHOLDER: set to the production origin (no trailing slash). Used for canonical,
  // Open Graph, JSON-LD, sitemap.xml and robots.txt.
  url: 'https://www.kumaragrofarms.example',

  locale: 'en',
  themeColor: '#FAF9F4',

  contact: {
    // Set to true once the values below are real.
    configured: true,

    phoneDisplay: '+91 7500769950',
    phoneHref: '+91 7500769950', // country code + number; non-digits are stripped for tel:
    email: 'eshaan.bhardy@gmail.com',
    location: 'Himachal Pradesh',
    whatsappNumber: '917500769950', // country code + number; non-digits are stripped for wa.me
    whatsappMessage: 'Hello Kumar Agro Farms, I would like to know more about your products.',
  },
};
