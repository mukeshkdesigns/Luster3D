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

function stripExistingSeoTags(html) {
  return html
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:(?:type|title|description|url|image)"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:(?:card|image)"[^>]*>\s*/gi, '')
    .replace(/<script\s+id="luster3d-icon-jsonld"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
}

function writeSeoPage(relPath, { title, description, canonical, jsonLd, noscriptHtml, rootHtml }) {
  let html = stripExistingSeoTags(template);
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
    <style>.seo-prerender-shell{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}</style>
  </head>`;

  html = html.replace(/<\/head>/i, headInject);
  if (rootHtml) {
    html = html.replace(/<div id="root"><\/div>/i, `<div id="root"><div class="seo-prerender-shell">${rootHtml}</div></div>`);
  } else if (noscriptHtml) {
    html = html.replace(/<body>/i, `<body>\n    <noscript>${noscriptHtml}</noscript>`);
  }

  const outDir = relPath ? path.join(distDir, relPath) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

const HOME_TITLE = 'Free 3D Icon Maker Online: SVG & PNG to 3D | Luster3D';
const HOME_DESC =
  'Convert flat SVG logos and PNG icons into 3D online for free. Customize 96 materials, animate spins, and export PNG, WebM, or GLB in your browser.';
const HOME_CANONICAL = `${SITE_ORIGIN}/`;

const HOME_ROOT_HTML = `<main>
  <section>
    <h1>Convert Flat Icons into Luster 3D Marks</h1>
    <p>Turn any SVG logo, PNG icon, or custom text into glossy 3D Liquid Glass, Copper, Neon, and Soft Clay assets—with transparent PNG, WebM video, and GLB export.</p>
    <p><a href="${SITE_ORIGIN}/studio/">Open 3D Studio</a> · <a href="${SITE_ORIGIN}/icons/">Browse 40+ 3D Icons</a> · <a href="${SITE_ORIGIN}/3d-app-icon-maker/">3D App Icon Maker</a> · <a href="${SITE_ORIGIN}/spinning-logo/">3D Spinning Logo</a> · <a href="${SITE_ORIGIN}/svg-to-3d/">SVG Logo to 3D Model</a></p>
  </section>
  <section>
    <h2>What Luster3D Does</h2>
    <p>Luster3D is a browser-based 3D icon maker that extrudes flat 2D vector and raster graphics into physically based 3D objects. Drop an SVG logo, upload a PNG icon, pick from 40 built-in brand and UI marks, or type custom 3D text, and Luster3D builds a beveled 3D mesh directly in WebGL without requiring desktop 3D software.</p>
    <p>You can style your model with 96 material presets across 17 categories—including Liquid Glass, Liquid Chrome, Copper, Solar Gold, Soft Clay, Hard Enamel, Carbon Fibre, and Natural Wood—and fine-tune extrusion depth, bevel, shine, environment rotation, and background color in real time. Free exports cover 512px and 1024px transparent PNGs, 720p 30fps WebM loops, and .glb 3D models.</p>
  </section>
  <section>
    <h2>How to Convert an Icon to 3D in 3 Steps</h2>
    <ol>
      <li><strong>Upload SVG, PNG, or Pick an Icon:</strong> Drag and drop an SVG or PNG file, paste raw SVG code, type custom text, or choose from 40 curated icons and 8 geometric shapes in the studio sidebar.</li>
      <li><strong>Apply Materials &amp; Lighting:</strong> Pick any of the 96 PBR material presets, adjust extrusion depth and bevel, rotate the studio environment, or enable Orbit, Spin, Tumble, Reveal, or Pulse motion.</li>
      <li><strong>Export PNG, WebM, or GLB:</strong> Download a transparent PNG render (up to 1024px free), record a looping WebM video, or export a .glb 3D mesh for Blender, Three.js, and web projects.</li>
    </ol>
  </section>
  <section>
    <h2>Real 2D-to-3D Examples</h2>
    <img src="${SITE_ORIGIN}/featured-before-after.jpg" alt="Side-by-side comparison of a flat 2D vector icon converted into a 3D Copper and Liquid Glass icon in Luster3D" />
    <p>Explore ready-to-customize effect presets such as <a href="${SITE_ORIGIN}/effect/svg-to-3d-liquid-glass">3D Liquid Glass</a>, <a href="${SITE_ORIGIN}/effect/png-to-3d-liquid-chrome">3D Liquid Chrome</a>, <a href="${SITE_ORIGIN}/effect/svg-to-3d-soft-clay">3D Soft Clay</a>, and <a href="${SITE_ORIGIN}/effect/png-to-3d-copper">3D Copper</a>, or open any icon from the <a href="${SITE_ORIGIN}/icons">40+ 3D Icons Directory</a> directly in the studio.</p>
  </section>
  <section>
    <h2>Common Use Cases</h2>
    <ul>
      <li><strong>Landing Pages &amp; Hero Visuals:</strong> Turn flat product marks and feature icons into tactile 3D renders with transparent backgrounds for SaaS hero sections, bento cards, and feature callouts.</li>
      <li><strong>App Icons &amp; Pitch Decks:</strong> Test metallic, glass, or clay finishes on app badges and brand symbols in seconds before committing to full 3D production in Blender or Cinema 4D.</li>
      <li><strong>Spinning Logos &amp; Web 3D:</strong> Record looping WebM animations for social posts and UI loaders, or export .glb meshes to drop straight into Three.js, React Three Fiber, or Webflow.</li>
    </ul>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    <h3>What file formats can I upload to Luster3D?</h3>
    <p>You can upload any SVG file, paste raw SVG markup, or drop a PNG image. You can also start from 40 built-in icons, 8 geometric shapes, or custom 3D text in sans, serif, or mono fonts.</p>
    <h3>Is Luster3D free to use and are there watermarks?</h3>
    <p>Yes. Free exports include 512px and 1024px PNG images (solid or transparent) with no watermark, 720p 30fps WebM video loops (with a small watermark on non-brand icons), and .glb 3D mesh files. Higher-resolution 2K/4K PNGs, 1080p 60fps watermark-free WebM, OBJ/STL meshes, and three Pro material categories require Pro mode.</p>
    <h3>What export formats does Luster3D support?</h3>
    <p>You can download static PNG renders with optional transparency, animated WebM (VP9) loops in 3s to 8s durations, or 3D geometry in GLB (free), OBJ, and STL formats for Blender, Figma plugins, or Three.js.</p>
    <h3>Can I animate my 3D logo or icon?</h3>
    <p>Yes. Choose from five built-in motion modes—Orbit, Spin, Tumble, Reveal, and Pulse—adjust speed, and export the live animation directly as a WebM video.</p>
    <h3>Do my uploaded SVG or PNG files leave my browser?</h3>
    <p>No. All 3D extrusion, PBR shading, studio lighting, and image/video/mesh exports run locally inside your browser using Three.js and WebGL.</p>
  </section>
</main>`;

writeSeoPage('', {
  title: HOME_TITLE,
  description: HOME_DESC,
  canonical: HOME_CANONICAL,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Luster3D',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    description: HOME_DESC,
    url: HOME_CANONICAL,
    image: `${SITE_ORIGIN}/featured-before-after.jpg`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  rootHtml: HOME_ROOT_HTML,
});

let count = 0;
for (const m of effectBlocks) {
  const [, slug, name, title, description] = m;
  const canonical = `${SITE_ORIGIN}/effect/${slug}`;
  writeSeoPage(path.join('effect', slug), {
    title: `${title} | Luster3D`,
    description,
    canonical: `${canonical}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${name} Converter — Luster3D`,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      description,
      url: `${canonical}/`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    noscriptHtml: `<main><h1>${esc(title)}</h1><p>${esc(description)}</p></main>`,
  });
  count += 1;
}

for (const m of iconBlocks) {
  const [, slug, name, category, description] = m;
  const canonical = `${SITE_ORIGIN}/icon/${slug}/`;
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

// Phase 2 dedicated landing pages
const USE_CASE_PAGES = [
  {
    slug: '3d-app-icon-maker',
    navLabel: '3D App Icon',
    keyword: '3d app icon',
    title: 'Free 3D App Icon Maker Online (SVG & PNG) | Luster3D',
    description:
      'Make a 3D app icon online from any SVG or PNG. Pick a glossy, matte or glass tile, style materials and lighting, then export. Try Luster3D.',
    h1: 'Free 3D App Icon Maker Online',
    intro:
      'Turn a flat logo or icon into a 3D app icon in your browser. Drop in an SVG or PNG, place it on a 3D app icon tile, then style the material, lighting and background. Luster3D is a 3D app icon generator for developers, designers and founders who want depth without learning 3D modeling software.',
    steps: [
      'Add your artwork: Drop an SVG or PNG into the Import tab, or start from the Icons, Shapes or Text tabs.',
      'Set up the tile: Choose a tile color and a Glossy, Matte or Glass finish. Adjust Tile Roundness, Tile Thickness, Tile Edge and Logo Distance.',
      'Style the icon: Pick a material such as Frosted Rainbow, then tune the lighting and background.',
      'Export: Choose the 1:1 aspect ratio and click Export.',
    ],
    faqs: [
      {
        q: 'How do I make a 3D app icon online?',
        a: 'Import an SVG or PNG into Luster3D, set up the app icon tile, choose a material and lighting, then click Export.',
      },
      {
        q: 'Do I need Blender or 3D design skills?',
        a: 'No. You control the tile, material, lighting and depth with presets and sliders in your browser.',
      },
      {
        q: 'Can I turn a PNG into a 3D icon?',
        a: 'Yes. Luster3D accepts PNG and SVG files, and your imported file stays in your browser. A clean silhouette on a transparent background usually gives the best result.',
      },
      {
        q: 'Is SVG or PNG better for a 3D icon?',
        a: 'SVG is usually better because vector edges stay sharp. Use a large, clean PNG if you do not have a vector file.',
      },
      {
        q: 'What size should an app icon be?',
        a: 'Prepare a 1024 × 1024 px image for the Apple App Store and a 512 × 512 px image for the Google Play listing.',
      },
      {
        q: 'Should an iOS app icon have rounded corners?',
        a: 'No. App Store artwork should be a full square with a solid background, because Apple applies the rounded shape. A rounded 3D tile works well for websites and mockups. For the App Store, crop your export so no transparent area or rounded tile edge remains.',
      },
      {
        q: 'Can I make a 3D icon with a transparent background?',
        a: 'Yes. In the Background panel, choose Transparent before you export. Use it for websites, presentations and mockups, not for your App Store icon.',
      },
      {
        q: 'Can I use a 3D icon as my Android app icon?',
        a: 'You can use it for the Google Play listing. Android launcher icons also need separate foreground and background layers, which you can set up in Android Studio.',
      },
    ],
  },
  {
    slug: 'spinning-logo',
    navLabel: '3D Spinning Logo',
    keyword: '3d spinning logo',
    title: '3D Spinning Logo Maker — Animate & Export WebM Loops | Luster3D',
    description:
      'Turn any flat logo into a 3D spinning logo online. Adjust rotation speed, metallic or glass shaders, and export looping WebM videos in your browser.',
    h1: 'Make a 3D Spinning Logo in Seconds',
    intro:
      'Convert your SVG or PNG brand mark into a smooth 3D spinning logo with Orbit, Spin, Tumble, Reveal, or Pulse animation and export as a WebM video loop.',
    steps: [
      'Import Your Brand Mark: Upload your company SVG or PNG logo, or paste raw SVG code straight from Figma or Illustrator.',
      'Enable Spin & Tune Speed: Select the Spin motion preset, adjust playback speed, and pick a reflective metal or glossy finish.',
      'Record WebM Video Loop: Open Export > Video to render a 720p 30fps WebM loop for free (or 1080p 60fps watermark-free in Pro).',
    ],
    faqs: [
      {
        q: 'What video format does the 3D spinning logo export?',
        a: 'Luster3D records live WebGL frames into WebM (VP9) video in 3s, 4s, 6s, or 8s durations.',
      },
      {
        q: 'Is there a watermark on spinning logo videos?',
        a: 'Free mode adds a small watermark to 720p 30fps WebM exports on non-brand icons. Pro mode unlocks watermark-free 1080p 60fps WebM exports.',
      },
      {
        q: 'Can I control how fast the logo spins?',
        a: 'Yes. Use the Motion Speed slider in the Studio right inspector to slow down or speed up the Spin, Orbit, Tumble, Reveal, or Pulse animation.',
      },
    ],
  },
  {
    slug: 'svg-to-3d',
    navLabel: 'SVG to 3D Model',
    keyword: 'logo to 3d model',
    title: 'SVG Logo to 3D Model Converter — Export GLB Online | Luster3D',
    description:
      'Convert any SVG logo to a 3D model online for free. Extrude vector paths with custom depth, bevel, and PBR materials, then export .glb for Blender or web.',
    h1: 'Convert an SVG Logo to a 3D Model',
    intro:
      'Extrude clean vector SVG paths into a beveled 3D mesh with PBR materials and export directly as .glb for Three.js, React Three Fiber, or Blender.',
    steps: [
      'Drop or Paste Your SVG: Upload an .svg file or paste SVG markup copied from Figma, Illustrator, or Sketch.',
      'Set Extrusion Depth & Bevel: Adjust thickness, bevel edges, and PBR material presets like Copper, Titanium, or Carbon Fibre.',
      'Download .GLB 3D Model: Export a .glb file for free to use in Three.js, Webflow, Spline, or Blender, or export .obj/.stl in Pro.',
    ],
    faqs: [
      {
        q: 'Which 3D model formats can I export from an SVG?',
        a: 'Binary glTF (.glb) with PBR materials is free to export. Wavefront (.obj) and 3D-print-ready (.stl) formats are available in Pro mode.',
      },
      {
        q: 'Does Luster3D keep my SVG sharp when converting to 3D?',
        a: 'Yes. Vector paths are tessellated directly from your SVG geometry rather than rasterized, keeping edges crisp at any zoom level.',
      },
      {
        q: 'Can I open the exported .glb in Blender or Three.js?',
        a: 'Yes. Standard .glb files import directly into Blender, Three.js, React Three Fiber, and most modern web 3D viewers.',
      },
    ],
  },
];

for (const uc of USE_CASE_PAGES) {
  const canonical = `${SITE_ORIGIN}/${uc.slug}/`;
  const siblings = USE_CASE_PAGES.filter((p) => p.slug !== uc.slug);
  const rootHtml = `<main>
  <section>
    <h1>${esc(uc.h1)}</h1>
    <p>${esc(uc.intro)}</p>
  </section>
  <section>
    <h2>How It Works in 3 Steps</h2>
    <ol>
      ${uc.steps.map((s) => `<li>${esc(s)}</li>`).join('\n      ')}
    </ol>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    ${uc.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n    ')}
  </section>
  <section>
    <h2>Related 3D Tools</h2>
    <p><a href="${SITE_ORIGIN}/">Luster3D Home</a> · ${siblings.map((s) => `<a href="${SITE_ORIGIN}/${s.slug}/">${esc(s.navLabel)}</a>`).join(' · ')}</p>
  </section>
</main>`;

  writeSeoPage(uc.slug, {
    title: uc.title,
    description: uc.description,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: `${uc.navLabel} — Luster3D`,
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Web',
          description: uc.description,
          url: canonical,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: uc.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
    rootHtml,
  });
  count += 1;
}

// Directory, Studio & Home V2 pages
writeSeoPage('icons', {
  title: 'Curated 3D Icons & Brand Logos — Free PNG, Video & GLB | Luster3D',
  description: 'Explore 40+ designer-ready 3D icons and brand logos in Copper, Liquid Chrome, Glass, and Neon. Customize and download free.',
  canonical: `${SITE_ORIGIN}/icons/`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Curated 3D Icons',
    url: `${SITE_ORIGIN}/icons/`,
  },
  rootHtml: `<main><h1>Curated 3D Icons &amp; Brand Logos</h1><p>Explore 40+ designer-ready 3D icons and brand logos in Luster3D.</p></main>`,
});
count += 1;

writeSeoPage('studio', {
  title: '3D Icon Studio — Convert SVG & PNG to 3D | Luster3D',
  description: HOME_DESC,
  canonical: `${SITE_ORIGIN}/`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Luster3D Studio',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    url: `${SITE_ORIGIN}/`,
  },
  rootHtml: HOME_ROOT_HTML,
});
count += 1;

writeSeoPage('home2', {
  title: HOME_TITLE,
  description: HOME_DESC,
  canonical: HOME_CANONICAL,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Luster3D',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    url: HOME_CANONICAL,
  },
  rootHtml: HOME_ROOT_HTML,
});
count += 1;

// Real 404.html for Apache ErrorDocument 404
{
  let html404 = stripExistingSeoTags(template);
  html404 = html404.replace(/<title>[\s\S]*?<\/title>/i, '<title>404 — Page Not Found | Luster3D</title>');
  html404 = html404.replace(/<\/head>/i, '<meta name="robots" content="noindex" /></head>');
  html404 = html404.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><h1>404 — Page Not Found</h1><p>The page you requested does not exist on Luster3D. <a href="${SITE_ORIGIN}/">Return to Luster3D Home</a>.</p></main></div>`
  );
  fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf8');
}

// Generate sitemap.xml with trailing-slash canonical URLs under https://mukeshkdesigns.com/luster3d/
const sitemapUrls = [
  { loc: `${SITE_ORIGIN}/`, priority: '1.0' },
  ...USE_CASE_PAGES.map((u) => ({ loc: `${SITE_ORIGIN}/${u.slug}/`, priority: '0.9' })),
  { loc: `${SITE_ORIGIN}/icons/`, priority: '0.9' },
  ...iconBlocks.map((m) => ({ loc: `${SITE_ORIGIN}/icon/${m[1]}/`, priority: '0.8' })),
  ...effectBlocks.map((m) => ({ loc: `${SITE_ORIGIN}/effect/${m[1]}/`, priority: '0.9' })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Prerendered ${count} static SEO pages, 404.html, and sitemap.xml (${sitemapUrls.length} URLs) in dist/.`);
