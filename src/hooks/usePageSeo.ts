import { useEffect } from 'react';
import { buildStructuredDataJson, resolveSeoRoute, type SeoRouteMeta } from '../data/seoRoutes';

interface SeoOverrides {
  title?: string;
  description?: string;
  robots?: string;
}

export function usePageSeo(pathname: string, overrides?: SeoOverrides): void {
  useEffect(() => {
    const baseMeta: SeoRouteMeta = resolveSeoRoute(pathname);
    const title = overrides?.title || baseMeta.title;
    const description = overrides?.description || baseMeta.description;
    const robots = overrides?.robots || baseMeta.robots || 'index, follow';
    const origin = window.location.origin;
    const canonical = `${origin}${pathname === '/' ? '' : pathname}`;

    document.title = title;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', robots);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);

    // Replace dynamically managed JSON-LD scripts
    document.querySelectorAll('script[data-dynamic-seo="true"]').forEach((node) => node.remove());
    const schemas = buildStructuredDataJson(
      { ...baseMeta, title, description, path: pathname },
      origin
    );
    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-seo', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname, overrides?.title, overrides?.description, overrides?.robots]);
}
