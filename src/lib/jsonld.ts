import type { CollectionEntry } from 'astro:content';
import { site } from '../config/site';

/** schema.org LocalBusiness for the home page. */
export function localBusiness(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone.e164,
    priceRange: '$$',
    areaServed: site.location.areaServed,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      postalCode: site.location.postalCode,
      addressCountry: site.location.country,
    },
  };
}

/** schema.org Service entries for /services. */
export function services(entries: CollectionEntry<'services'>[]): Record<string, unknown>[] {
  return entries.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.data.title,
    description: s.data.summary,
    url: `${site.url}/services#${s.id}`,
    provider: { '@id': `${site.url}/#business` },
    areaServed: site.location.areaServed,
  }));
}
