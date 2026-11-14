import { PRODUCTS } from '../config/content';
import { IMAGES } from '../config/images';
import { SITE } from '../config/site.config';
import { e164 } from './contact-links';
import { absoluteUrl } from './seo.service';

/**
 * Builds the Schema.org graph. Only facts that exist in the site config are emitted:
 * contact details are omitted until `SITE.contact.configured` is true, and no
 * address, rating, price or certification is ever invented.
 */
export function buildStructuredData(): object {
  const orgId = `${absoluteUrl()}#organization`;
  const contact = SITE.contact;

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE.name,
    legalName: SITE.legalName,
    url: absoluteUrl(),
    logo: absoluteUrl('favicon.svg'),
    image: absoluteUrl('images/og-image.jpg'),
    description: SITE.description,
    slogan: SITE.tagline,
  };

  if (contact.configured) {
    organization['email'] = contact.email;
    organization['telephone'] = e164();
    organization['contactPoint'] = {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: e164(),
      email: contact.email,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${absoluteUrl()}#website`,
        url: absoluteUrl(),
        name: SITE.name,
        description: SITE.description,
        inLanguage: SITE.locale,
        publisher: { '@id': orgId },
      },
      {
        '@type': 'ItemList',
        '@id': `${absoluteUrl()}#products`,
        name: 'Products from Kumar Agro Farms',
        itemListElement: PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            '@id': `${absoluteUrl()}#${product.id}`,
            name: product.name,
            description: product.description,
            image: absoluteUrl(`images/${IMAGES[product.image].name}-1200.webp`),
            url: `${absoluteUrl()}#${product.id}`,
            brand: { '@type': 'Brand', name: SITE.name },
          },
        })),
      },
    ],
  };
}
