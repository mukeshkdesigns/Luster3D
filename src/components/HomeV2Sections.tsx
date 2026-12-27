import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { EFFECT_SEO_PAGES, EffectSeoPage } from '../engine/effectsSeo';
import { SAMPLE_ICONS, SampleIcon } from '../engine/sampleIcons';
import { CopperOrbitIcon } from './CopperOrbitIcon';

interface HomeV2SectionsProps {
  basePath: string;
  onOpenIcons: () => void;
  onSelectIcon: (icon: SampleIcon) => void;
  onSelectEffect: (effect: EffectSeoPage) => void;
  onScrollToTool: () => void;
  footer: React.ReactNode;
}

const HOME_V2_FAQS = [
  {
    q: 'What file formats can I upload to Luster3D?',
    a: 'You can upload any SVG file, paste raw SVG markup, or drop a PNG image. You can also start from 40 built-in icons, 8 geometric shapes, or custom 3D text in sans, serif, or mono fonts.',
  },
  {
    q: 'Is Luster3D free to use and are there watermarks?',
    a: 'Yes. Free exports include 512px and 1024px PNG images (solid or transparent) with no watermark, 720p 30fps WebM video loops (with a small watermark on non-brand icons), and .glb 3D mesh files. Higher-resolution 2K/4K PNGs, 1080p 60fps watermark-free WebM, OBJ/STL meshes, and three Pro material categories require Pro mode.',
  },
  {
    q: 'What export formats does Luster3D support?',
    a: 'You can download static PNG renders with optional transparency, animated WebM (VP9) loops in 3s to 8s durations, or 3D geometry in GLB (free), OBJ, and STL formats for Blender, Figma plugins, or Three.js.',
  },
  {
    q: 'Can I animate my 3D logo or icon?',
    a: 'Yes. Choose from five built-in motion modes—Orbit, Spin, Tumble, Reveal, and Pulse—adjust speed, and export the live animation directly as a WebM video.',
  },
  {
    q: 'Do my uploaded SVG or PNG files leave my browser?',
    a: 'No. All 3D extrusion, PBR shading, studio lighting, and image/video/mesh exports run locally inside your browser using Three.js and WebGL.',
  },
];

const PETAL_LOGO_PATH =
  'M100.17 25.14C104.27 23.12 107.5 17.93 111.38 15.22C122.7 7.32 137.94 5.7 150.73 10.79C155.34 12.62 168.74 19.14 166.03 25.5C164.39 29.37 152.97 39.02 149.41 42.58C140.62 51.36 122.99 71.81 112.94 76.78C106.7 79.87 99.37 80.42 92.61 78.85C80.16 75.95 68.32 60.31 59.42 51.41C52.87 44.85 46.31 38.3 39.76 31.74C37.65 29.63 33.43 26.78 33.42 23.5C33.39 18.88 41.22 14.64 44.71 12.86C57.32 6.42 73.1 5.89 85.52 13.31C88.89 15.32 98.16 24.68 100.17 25.14ZM25.13 99.83C23.13 95.76 17.99 92.4 15.25 88.58C7.18 77.29 5.93 62.1 10.8 49.28C12.32 45.26 19.1 31.99 24.52 33.6C28.42 34.77 38.61 46.61 42.08 50.09C51.02 59.03 71.69 76.85 76.76 87.09C79.78 93.2 80.29 100.44 78.85 107.07C76.07 119.89 59.7 132.28 50.58 141.41C44.24 147.74 37.91 154.07 31.58 160.41C29.47 162.51 26.77 166.5 23.5 166.53C19.28 166.58 15.58 159.88 13.75 156.76C6.25 143.98 5.9 127.69 13.2 114.7C15.28 111 24.6 102.11 25.13 99.83ZM174.85 100.17C176.91 104.26 181.99 107.56 184.72 111.44C192.63 122.69 194 137.65 189.22 150.4C187.48 155.04 180.83 168.69 174.49 166.04C170.58 164.41 160.67 152.69 157.07 149.09C148.36 140.38 128.11 122.93 123.23 112.92C120.24 106.79 119.53 99.32 121.18 92.69C124.36 79.87 139.72 68.27 148.91 59.08C155.35 52.63 161.79 46.18 168.24 39.74C170.35 37.63 173.21 33.4 176.5 33.42C180.76 33.44 184.41 40.08 186.28 43.22C193.78 55.76 194.33 72.84 186.68 85.51C184.66 88.86 175.32 98.15 174.85 100.17ZM100.17 174.86C97.03 175.58 90.57 183.59 86.94 185.78C74.28 193.42 58.08 194.31 44.95 187.21C41.44 185.32 33.44 181.2 33.42 176.5C33.4 173.14 37.75 170.21 39.9 168.06C46.29 161.68 52.68 155.29 59.07 148.9C68.19 139.78 79.92 124.26 92.67 121.17C99.35 119.55 106.75 120.22 112.92 123.23C122.9 128.1 140.55 148.53 149.26 157.24C152.83 160.81 164.42 170.61 166.04 174.49C168.72 180.91 155.06 187.4 150.45 189.26C137.9 194.32 122.47 192.56 111.43 184.74C107.57 182.01 104.26 176.89 100.17 174.86Z';

export const HomeV2Sections: React.FC<HomeV2SectionsProps> = ({
  basePath,
  onOpenIcons,
  onSelectIcon,
  onSelectEffect,
  onScrollToTool,
  footer,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredIcons = SAMPLE_ICONS.slice(0, 8);

  return (
    <>
    <div className="tp-home-body home2-content">
      {/* Primary H1 & Intro */}
      <section className="effect-section home2-intro">
        <div className="home2-intro-grid">
          <div className="home2-intro-copy">
            <span className="effect-kicker">
              <Sparkles size={12} />
              <span>Free Browser 3D Studio</span>
            </span>
            <h1 className="home2-h1">
              Free 3D Icon Maker Online: Convert <em>SVG &amp; PNG</em> to 3D
            </h1>
            <div className="effect-editorial-copy">
              <p>
                Luster3D is a browser-based 3D icon maker that extrudes flat 2D vector and raster
                graphics into physically based 3D objects. Drop an SVG logo, upload a PNG icon, pick
                from 40 built-in brand and UI marks, or type custom 3D text in the studio above—and
                Luster3D builds a beveled 3D mesh directly in WebGL without desktop 3D software.
              </p>
              <p>
                Style your model with 96 material presets across 17 categories—including Liquid
                Glass, Liquid Chrome, Copper, Solar Gold, Soft Clay, Hard Enamel, Carbon Fibre, and
                Natural Wood—and fine-tune extrusion depth, bevel, shine, environment rotation, and
                background color in real time. Free exports cover 512px and 1024px transparent
                PNGs, 720p 30fps WebM loops, and .glb 3D models.
              </p>
            </div>
          </div>

          <div className="home2-intro-stage" aria-hidden="true">
            <svg
              viewBox="0 0 360 220"
              className="home2-intro-svg"
              role="img"
              aria-label="2D SVG or PNG converted into a 3D Icon"
            >
              <defs>
                <linearGradient id="h2Glyph3d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="32%" stopColor="#a855f7" />
                  <stop offset="68%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <linearGradient id="h2Side3d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b0764" />
                  <stop offset="45%" stopColor="#831843" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <linearGradient id="h2Specular3d" x1="0" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0.45" />
                </linearGradient>
                <filter id="h2DropShadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="6" dy="10" stdDeviation="6" floodColor="#6b21a8" floodOpacity="0.24" />
                </filter>
              </defs>

              {/* Left: Dashed 2D SVG / PNG box */}
              <rect
                x="34"
                y="56"
                width="88"
                height="88"
                rx="20"
                fill="none"
                stroke="var(--border-active)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <g transform="translate(78 100) scale(0.24) translate(-100 -100)">
                <path d={PETAL_LOGO_PATH} fill="var(--text)" fillOpacity="0.72" fillRule="evenodd" />
              </g>
              <text x="78" y="168" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
                2D SVG / PNG
              </text>

              {/* Center Arrow */}
              <path
                d="M142 100h34m-7-6l7 6-7 6"
                fill="none"
                stroke="var(--text-secondary)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Right: Angled 3D Extruded Icon with thick beveled side walls */}
              <g filter="url(#h2DropShadow)">
                {[11, 9.5, 8, 6.5, 5, 3.5, 2].map((offset) => (
                  <g
                    key={offset}
                    transform={`translate(${254 + offset} ${96 + offset * 0.45}) skewY(-8) scale(0.42 0.46) translate(-100 -100)`}
                  >
                    <path d={PETAL_LOGO_PATH} fill="url(#h2Side3d)" fillRule="evenodd" />
                  </g>
                ))}
                <g transform="translate(254 96) skewY(-8) scale(0.42 0.46) translate(-100 -100)">
                  <path
                    d={PETAL_LOGO_PATH}
                    fill="url(#h2Glyph3d)"
                    fillRule="evenodd"
                    stroke="url(#h2Specular3d)"
                    strokeWidth="2.5"
                  />
                </g>
              </g>
              <text x="258" y="168" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
                3D Icon
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 3-Step How-To */}
      <section className="effect-section">
        <h2>How to Convert an Icon to 3D in 3 Steps</h2>
        <div className="effect-steps-grid">
          <div className="effect-info-card">
            <span className="effect-step-num">STEP 01</span>
            <h3>Upload SVG, PNG, or Pick an Icon</h3>
            <p>
              Drag and drop an SVG or PNG file onto the 3D canvas above, paste raw SVG code, type
              custom text, or choose from 40 curated icons and 8 geometric shapes in the left
              sidebar.
            </p>
          </div>
          <div className="effect-info-card">
            <span className="effect-step-num">STEP 02</span>
            <h3>Apply Materials &amp; Lighting</h3>
            <p>
              Pick any of the 96 PBR material presets in the right inspector, adjust extrusion depth
              and bevel, rotate the studio environment, or enable Orbit, Spin, Tumble, Reveal, or
              Pulse motion.
            </p>
          </div>
          <div className="effect-info-card">
            <span className="effect-step-num">STEP 03</span>
            <h3>Export PNG, WebM, or GLB</h3>
            <p>
              Click Export to download a transparent PNG render (up to 1024px free), record a
              looping WebM video, or export a .glb 3D mesh for Blender, Three.js, and web
              projects.
            </p>
          </div>
        </div>
      </section>

      {/* Real Examples */}
      <section className="effect-section">
        <div className="home2-examples-card">
          <div className="home2-examples-copy">
            <h2>Real 2D-to-3D Examples</h2>
            <div className="effect-editorial-copy">
              <p>
                Explore ready-to-customize effect presets such as{' '}
                <a
                  href={`${basePath}/effect/svg-to-3d-liquid-glass`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectEffect(EFFECT_SEO_PAGES[0]);
                  }}
                >
                  3D Liquid Glass
                </a>
                ,{' '}
                <a
                  href={`${basePath}/effect/png-to-3d-liquid-chrome`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectEffect(EFFECT_SEO_PAGES[9]);
                  }}
                >
                  3D Liquid Chrome
                </a>
                ,{' '}
                <a
                  href={`${basePath}/effect/svg-to-3d-soft-clay`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectEffect(EFFECT_SEO_PAGES[8]);
                  }}
                >
                  3D Soft Clay
                </a>
                , and{' '}
                <a
                  href={`${basePath}/effect/png-to-3d-copper`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectEffect(EFFECT_SEO_PAGES[13]);
                  }}
                >
                  3D Copper
                </a>
                , or scroll back up to test any material directly on your own icon.
              </p>
            </div>
          </div>

          <div className="home2-examples-media">
            <div className="home2-compare-frame">
          <div className="effect-featured-compare">
            <div
              className="effect-featured-pane"
              style={{
                background: 'var(--surface-subtle)',
                border: '1px solid var(--border)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span className="effect-card-tag">Before · Flat 2D SVG / PNG</span>
              <svg
                viewBox="0 0 200 200"
                width="140"
                height="140"
                aria-label="Flat 2D Luster3D icon before conversion"
              >
                <path d={PETAL_LOGO_PATH} fill="var(--text)" fillRule="evenodd" />
              </svg>
            </div>
            <div
              className="effect-featured-pane"
              style={{
                background: '#090a0d',
                border: '1px solid var(--border)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span className="effect-card-tag effect-card-tag-dark">After · 3D Brushed Copper</span>
              <svg
                viewBox="0 0 240 220"
                width="175"
                height="160"
                aria-label="3D Brushed Copper Luster3D icon after conversion"
              >
                <defs>
                  <linearGradient id="h2CopperFront" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fdba74" />
                    <stop offset="38%" stopColor="#ea580c" />
                    <stop offset="75%" stopColor="#c2410c" />
                    <stop offset="100%" stopColor="#7c2d12" />
                  </linearGradient>
                  <linearGradient id="h2CopperSide" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7c2d12" />
                    <stop offset="50%" stopColor="#431407" />
                    <stop offset="100%" stopColor="#270b04" />
                  </linearGradient>
                  <linearGradient id="h2CopperRim" x1="0" y1="0" x2="0.85" y2="1">
                    <stop offset="0%" stopColor="#ffedd5" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#fb923c" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.55" />
                  </linearGradient>
                  <filter id="h2CopperGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="6" dy="10" stdDeviation="8" floodColor="#ea580c" floodOpacity="0.28" />
                  </filter>
                </defs>
                <g filter="url(#h2CopperGlow)">
                  {[12, 10.5, 9, 7.5, 6, 4.5, 3, 1.5].map((offset) => (
                    <g
                      key={offset}
                      transform={`translate(${115 + offset} ${108 + offset * 0.45}) skewY(-8) scale(0.68 0.74) translate(-100 -100)`}
                    >
                      <path d={PETAL_LOGO_PATH} fill="url(#h2CopperSide)" fillRule="evenodd" />
                    </g>
                  ))}
                  <g transform="translate(115 108) skewY(-8) scale(0.68 0.74) translate(-100 -100)">
                    <path
                      d={PETAL_LOGO_PATH}
                      fill="url(#h2CopperFront)"
                      fillRule="evenodd"
                      stroke="url(#h2CopperRim)"
                      strokeWidth="2.4"
                    />
                  </g>
                </g>
              </svg>
            </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Curated 3D Icons Bento Grid */}
      <section className="effect-section">
        <div className="tp-section-head">
          <h2>Curated 3D Icons &amp; Brand Logos</h2>
          <button type="button" className="tp-text-link" onClick={onOpenIcons}>
            <span>Browse all {SAMPLE_ICONS.length} icons</span>
            <ArrowRight size={14} />
          </button>
        </div>
        <div className="tp-bento-grid tp-bento-bordered" data-cols={4}>
          {featuredIcons.map((item, idx) => (
            <a
              key={item.id}
              href={`${basePath}/icon/${item.slug}`}
              className="tp-bento-cell"
              onClick={(e) => {
                e.preventDefault();
                onSelectIcon(item);
                onScrollToTool();
              }}
            >
              <span className="tp-cell-badge">{item.category}</span>
              <CopperOrbitIcon
                id={item.id}
                svg={item.svg}
                index={idx}
                alt={`${item.name} 3D Icon`}
              />
              <div className="tp-cell-pill">
                <strong>{item.name}</strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="effect-section">
        <h2>Common Use Cases</h2>
        <div className="effect-specs-grid">
          <a href={`${basePath}/3d-app-icon-maker/`} className="effect-info-card">
            <h3>3D App Icon Maker</h3>
            <p>
              Turn flat product marks and app badges into tactile 3D renders with beveled squircles
              and transparent backgrounds.
            </p>
          </a>
          <a href={`${basePath}/spinning-logo/`} className="effect-info-card">
            <h3>3D Spinning Logo</h3>
            <p>
              Record looping WebM animations with Orbit, Spin, Tumble, Reveal, and Pulse motion for
              hero sections and social posts.
            </p>
          </a>
          <a href={`${basePath}/svg-to-3d/`} className="effect-info-card">
            <h3>SVG Logo to 3D Model</h3>
            <p>
              Extrude clean vector paths into beveled 3D meshes and export .glb files straight into
              Blender, Three.js, or Webflow.
            </p>
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="effect-section">
        <h2>Frequently Asked Questions</h2>
        <div className="effect-faq-list">
          {HOME_V2_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className={`effect-faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="effect-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="effect-faq-icon" aria-hidden="true">
                    <ChevronDown size={14} />
                  </span>
                </button>
                {isOpen && <p className="effect-faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
    {footer}
    </>
  );
};
