import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { SeoService } from './seo.service';
import { SITE } from '../config/site.config';
import { buildStructuredData } from './structured-data';

describe('SeoService', () => {
  it('replaces metadata on repeated updates instead of duplicating it', () => {
    const seo = TestBed.inject(SeoService);
    const doc = TestBed.inject(DOCUMENT);

    seo.update({ title: 'First', description: 'One', path: '' });
    seo.update({ title: 'Second', description: 'Two', path: '' });

    expect(doc.title).toBe('Second');
    expect(doc.querySelectorAll('meta[name="description"]').length).toBe(1);
    expect(doc.querySelectorAll('meta[property="og:title"]').length).toBe(1);
    expect(doc.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(/\/$/);
  });

  it('writes a single JSON-LD script per id', () => {
    const seo = TestBed.inject(SeoService);
    const doc = TestBed.inject(DOCUMENT);

    seo.setJsonLd('test-ld', { a: 1 });
    seo.setJsonLd('test-ld', { a: 2 });

    const scripts = doc.querySelectorAll('script#test-ld');
    expect(scripts.length).toBe(1);
    expect(JSON.parse(scripts[0].textContent ?? '{}')).toEqual({ a: 2 });
  });
});

describe('buildStructuredData', () => {
  it('lists all five products and only exposes contact details once they are marked as configured', () => {
    const json = JSON.stringify(buildStructuredData());

    for (const name of ['Kesar (Saffron)', 'Mushrooms', 'Wheat', 'Corn', 'Pearls']) {
      expect(json).toContain(name);
    }
    expect(json.includes('telephone')).toBe(SITE.contact.configured);
    expect(json.includes(SITE.contact.email)).toBe(SITE.contact.configured);
  });
});
