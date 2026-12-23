import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found; skipping SEO prerender.');
  process.exit(0);
}

const template = fs.readFileSync(templatePath, 'utf8');
const SITE_ORIGIN = 'https://mukeshkdesigns.com/luster3d';

const effectsSource = fs.readFileSync(
  path.join(rootDir, 'src/engine/effectsSeo.ts'),
  'utf8'
);
const iconsSource = fs.readFileSync(
  path.join(rootDir, 'src/engine/sampleIcons.ts'),
  'utf8'
);

// Extract effect entries via regex from effectsSeo.ts
const effectBlocks = [
  ...effectsSource.matchAll(
    /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)',[\s\S]*?title:\s*'([^']+)',\s*description:\s*\n?\s*'([^']+)'/g
  ),
];

// Extract icon entries via regex from sampleIcons.ts
const iconBlocks = [...iconsSource.matchAll(/\{\s*id:\s*'[^']+',\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)',\s*category:\s*'([^']+)',[\s\S]*?description:\s*'([^']+)'/g)];

function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function writeSeoPage(relPath, { title, description, canonical, jsonLd, noscriptHtml }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);

  const headInject = `
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${esc(canonical)}" />
    <meta property="og:image" content="${SITE_ORIGIN}/featured-before-after.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${SITE_ORIGIN}/featured-before-after.jpg" />
    <script id="luster3d-icon-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </head>`;

  html = html.replace(/<\/head>/i, headInject);
  if (noscriptHtml) {
    html = html.replace(/<body>/i, `<body>\n    <noscript>${noscriptHtml}</noscript>`);
  }

  const outDir = path.join(distDir, relPath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

let count = 0;
for (const m of effectBlocks) {
  const [, slug, name, title, description] = m;
  const canonical = `${SITE_ORIGIN}/effect/${slug}`;
  writeSeoPage(path.join('effect', slug), {
    title: `${title} | Luster3D`,
    description,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${name} Converter — Luster3D`,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      description,
      url: canonical,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    noscriptHtml: `<main><h1>${esc(title)}</h1><p>${esc(description)}</p></main>`,
  });
  count += 1;
}

for (const m of iconBlocks) {
  const [, slug, name, category, description] = m;
  const canonical = `${SITE_ORIGIN}/icon/${slug}`;
  const title = `${name} 3D Icon — Free 3D PNG, Video & GLB | Luster3D`;
  writeSeoPage(path.join('icon', slug), {
    title,
    description,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ImageObject',
      name: `${name} 3D Icon (${category})`,
      description,
      contentUrl: canonical,
    },
    noscriptHtml: `<main><h1>${esc(name)} 3D Icon</h1><p>${esc(description)}</p></main>`,
  });
  count += 1;
}

console.log(`Prerendered ${count} static SEO pages in dist/.`);
