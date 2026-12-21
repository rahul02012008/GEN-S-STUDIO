import { useEffect } from 'react';
import { AppRoute, getPageSeo, TWITTER_HANDLE } from '../seo/seoConfig';
import { STUDIO_CONTACT } from '../data/studioData';

interface SeoHeadProps {
  route: AppRoute;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({ route }) => {
  useEffect(() => {
    const seo = getPageSeo(route);

    document.title = seo.title;
    upsertCanonical(seo.canonicalUrl);

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);

    // Open Graph
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('property', 'og:site_name', STUDIO_CONTACT.brand);

    // Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:site', TWITTER_HANDLE);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    // Replace JSON-LD scripts cleanly per route
    const existing = document.head.querySelectorAll('script[data-seo-schema="true"]');
    existing.forEach((node) => node.remove());

    seo.schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [route]);

  return null;
};
