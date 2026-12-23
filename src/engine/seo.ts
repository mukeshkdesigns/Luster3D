import { SampleIcon } from './sampleIcons';
import { EffectSeoPage } from './effectsSeo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function updateIconSeo(icon: SampleIcon | null, activePresetLabel?: string) {
  const origin = window.location.origin;

  if (!icon) {
    document.title = 'Luster3D — Free 3D Icon & Brand Logo Studio';
    upsertMeta(
      'name',
      'description',
      'Convert any SVG, PNG, or brand logo into high-contrast 3D icons in liquid chrome, gold, glass, and neon. Export PNG, WebM video, GLB, OBJ, and STL.'
    );
    return;
  }

  const presetPart = activePresetLabel ? ` (${activePresetLabel})` : '';
  const title = `${icon.name} 3D Icon${presetPart} — Free 3D PNG, Video & GLB | Luster3D`;
  const url = `${origin}/icon/${icon.slug}`;

  document.title = title;
  upsertMeta('name', 'description', icon.description);
  upsertMeta('name', 'keywords', icon.keywords.join(', '));
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', icon.description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:image', `${origin}/luster3d/featured-before-after.jpg`);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:image', `${origin}/luster3d/featured-before-after.jpg`);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  // Google Structured Data (ImageObject + BreadcrumbList) for Flaticon-style indexing
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageObject',
        name: `${icon.name} 3D Icon`,
        description: icon.description,
        keywords: icon.keywords.join(', '),
        contentUrl: url,
        encodingFormat: ['image/png', 'model/gltf-binary', 'video/webm'],
        creator: {
          '@type': 'Organization',
          name: 'Luster3D',
          url: origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Luster3D', item: origin },
          {
            '@type': 'ListItem',
            position: 2,
            name: `${icon.category} Icons`,
            item: `${origin}/icons`,
          },
          { '@type': 'ListItem', position: 3, name: `${icon.name} 3D Icon`, item: url },
        ],
      },
    ],
  };

  let ldScript = document.getElementById('luster3d-icon-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'luster3d-icon-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLd);
}

export function updateDirectorySeo(
  meta: { title: string; description: string; keywords: string[] },
  icons: SampleIcon[]
) {
  const origin = window.location.origin;
  const url = `${origin}/icons`;
  const pageTitle = `${meta.title} — Free 3D PNG, Video & GLB | Luster3D`;

  document.title = pageTitle;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.keywords.join(', '));
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', pageTitle);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', url);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: icons.length,
          itemListElement: icons.slice(0, 30).map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${item.name} 3D Icon`,
            url: `${origin}/icon/${item.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Luster3D', item: origin },
          { '@type': 'ListItem', position: 2, name: meta.title, item: url },
        ],
      },
    ],
  };

  let ldScript = document.getElementById('luster3d-icon-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'luster3d-icon-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLd);
}

export function updateEffectSeo(effect: EffectSeoPage) {
  const origin = window.location.origin;
  const url = `${origin}/effect/${effect.slug}`;
  const pageTitle = `${effect.title} | Luster3D`;

  document.title = pageTitle;
  upsertMeta('name', 'description', effect.description);
  upsertMeta('name', 'keywords', effect.keywords.join(', '));
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', pageTitle);
  upsertMeta('property', 'og:description', effect.description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:image', `${origin}/luster3d/featured-before-after.jpg`);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:image', `${origin}/luster3d/featured-before-after.jpg`);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: `${effect.name} Converter — Luster3D`,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web',
        description: effect.description,
        keywords: effect.keywords.join(', '),
        image: `${origin}/luster3d/featured-before-after.jpg`,
        url,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: effect.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Luster3D', item: origin },
          { '@type': 'ListItem', position: 2, name: effect.name, item: url },
        ],
      },
    ],
  };

  let ldScript = document.getElementById('luster3d-icon-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'luster3d-icon-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLd);
}
