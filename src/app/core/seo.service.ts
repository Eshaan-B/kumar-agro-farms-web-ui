import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../config/site.config';

export interface PageSeo {
  readonly title: string;
  readonly description: string;
  /** Path relative to the site origin, e.g. '' for home. */
  readonly path?: string;
  /** Path of the share image, relative to the site origin. */
  readonly image?: string;
  readonly imageAlt?: string;
  readonly noindex?: boolean;
}

export const absoluteUrl = (path = ''): string =>
  `${SITE.url.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

/** Sets per-page metadata with `updateTag`/replace semantics so tags are never duplicated. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(page: PageSeo): void {
    const url = absoluteUrl(page.path ?? '');
    const image = absoluteUrl(page.image ?? 'images/og-image.jpg');

    this.titleService.setTitle(page.title);

    this.setName('description', page.description);
    this.setName('robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    this.setProperty('og:type', 'website');
    this.setProperty('og:site_name', SITE.name);
    this.setProperty('og:locale', 'en');
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', page.imageAlt ?? SITE.tagline);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);
    this.setName('twitter:image:alt', page.imageAlt ?? SITE.tagline);

    this.setCanonical(url);
  }

  setJsonLd(id: string, data: object): void {
    const head = this.doc.head;
    let script = head.querySelector<HTMLScriptElement>(`script#${id}`);
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      head.appendChild(script);
    }
    // Escape "<" so the payload can never terminate the script element early.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name='${name}'`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property='${property}'`);
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
