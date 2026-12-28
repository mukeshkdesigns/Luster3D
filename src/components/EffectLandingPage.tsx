import React, { Suspense, lazy, useState } from 'react';
import { ArrowRight, Upload, Sparkles, Layers, ShieldCheck, CheckCircle2, ChevronDown } from 'lucide-react';
import { EffectSeoPage, EFFECT_SEO_PAGES } from '../engine/effectsSeo';
import { SAMPLE_ICONS } from '../engine/sampleIcons';
import { getPresetById } from '../engine/presets';
import type { StudioConfig } from './ChromeViewport';

const LazyChromeViewport = lazy(() =>
  import('./ChromeViewport').then((m) => ({ default: m.ChromeViewport }))
);

interface EffectLandingPageProps {
  effect: EffectSeoPage;
  baseConfig: StudioConfig;
  basePath: string;
  theme: 'light' | 'dark';
  onConvertNow: (effect: EffectSeoPage) => void;
  onUploadFile: (file: File, effect: EffectSeoPage) => void;
  onSelectEffectPage: (effect: EffectSeoPage) => void;
  footer: React.ReactNode;
}

const PETAL_LOGO_PATH =
  'M100.17 25.14C104.27 23.12 107.5 17.93 111.38 15.22C122.7 7.32 137.94 5.7 150.73 10.79C155.34 12.62 168.74 19.14 166.03 25.5C164.39 29.37 152.97 39.02 149.41 42.58C140.62 51.36 122.99 71.81 112.94 76.78C106.7 79.87 99.37 80.42 92.61 78.85C80.16 75.95 68.32 60.31 59.42 51.41C52.87 44.85 46.31 38.3 39.76 31.74C37.65 29.63 33.43 26.78 33.42 23.5C33.39 18.88 41.22 14.64 44.71 12.86C57.32 6.42 73.1 5.89 85.52 13.31C88.89 15.32 98.16 24.68 100.17 25.14ZM25.13 99.83C23.13 95.76 17.99 92.4 15.25 88.58C7.18 77.29 5.93 62.1 10.8 49.28C12.32 45.26 19.1 31.99 24.52 33.6C28.42 34.77 38.61 46.61 42.08 50.09C51.02 59.03 71.69 76.85 76.76 87.09C79.78 93.2 80.29 100.44 78.85 107.07C76.07 119.89 59.7 132.28 50.58 141.41C44.24 147.74 37.91 154.07 31.58 160.41C29.47 162.51 26.77 166.5 23.5 166.53C19.28 166.58 15.58 159.88 13.75 156.76C6.25 143.98 5.9 127.69 13.2 114.7C15.28 111 24.6 102.11 25.13 99.83ZM174.85 100.17C176.91 104.26 181.99 107.56 184.72 111.44C192.63 122.69 194 137.65 189.22 150.4C187.48 155.04 180.83 168.69 174.49 166.04C170.58 164.41 160.67 152.69 157.07 149.09C148.36 140.38 128.11 122.93 123.23 112.92C120.24 106.79 119.53 99.32 121.18 92.69C124.36 79.87 139.72 68.27 148.91 59.08C155.35 52.63 161.79 46.18 168.24 39.74C170.35 37.63 173.21 33.4 176.5 33.42C180.76 33.44 184.41 40.08 186.28 43.22C193.78 55.76 194.33 72.84 186.68 85.51C184.66 88.86 175.32 98.15 174.85 100.17ZM100.17 174.86C97.03 175.58 90.57 183.59 86.94 185.78C74.28 193.42 58.08 194.31 44.95 187.21C41.44 185.32 33.44 181.2 33.42 176.5C33.4 173.14 37.75 170.21 39.9 168.06C46.29 161.68 52.68 155.29 59.07 148.9C68.19 139.78 79.92 124.26 92.67 121.17C99.35 119.55 106.75 120.22 112.92 123.23C122.9 128.1 140.55 148.53 149.26 157.24C152.83 160.81 164.42 170.61 166.04 174.49C168.72 180.91 155.06 187.4 150.45 189.26C137.9 194.32 122.47 192.56 111.43 184.74C107.57 182.01 104.26 176.89 100.17 174.86Z';

export const EffectLandingPage: React.FC<EffectLandingPageProps> = ({
  effect,
  baseConfig,
  basePath,
  theme,
  onConvertNow,
  onUploadFile,
  onSelectEffectPage,
  footer,
}) => {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const demoIcon = SAMPLE_ICONS[1]; // Star 3D Icon for crisp before/after contrast

  const isLightBg =
    effect.bgColor === '#FFFFFF' ||
    effect.bgColor === '#F8FAFC' ||
    effect.bgColor === '#F4F4F5' ||
    effect.bgColor === '#FAFAFA';
  const showcaseBg = theme === 'dark' && isLightBg ? '#18181B' : effect.bgColor;
  const preset = getPresetById(effect.presetId);

  const previewConfig: StudioConfig = {
    ...baseConfig,
    sourceType: 'svg',
    svgContent: demoIcon.svg,
    colorPreset: effect.presetId,
    envMode: effect.envMode,
    bgColor: showcaseBg,
    bgMode: theme === 'dark' || !isLightBg ? 'dark' : 'white',
    shine: effect.shine,
    motionMode: 'orbit',
    motionPlaying: true,
    materialColor: null,
    roughness: null,
    metalness: null,
  };

  return (
    <div className="effect-landing-scroll">
      <input
        ref={fileRef}
        type="file"
        accept=".svg,.png,image/svg+xml,image/png"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onUploadFile(f, effect);
        }}
      />

      {/* Hero Section: SEO H1 + CTA + Live Preview */}
      <section className="effect-hero">
        <div className="effect-hero-inner">
          <div className="effect-hero-copy">
            <span className="effect-kicker">
              <Sparkles size={12} />
              <span>Free Online 3D Converter</span>
            </span>
            <h1>{effect.title}</h1>
            <p className="effect-hero-desc">{effect.description}</p>
            <div className="effect-hero-actions">
              <button
                type="button"
                className="effect-cta-primary"
                onClick={() => onConvertNow(effect)}
              >
                <span>Convert Now</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="effect-cta-secondary"
                onClick={() => fileRef.current?.click()}
              >
                <Upload size={14} />
                <span>Upload SVG / PNG</span>
              </button>
            </div>
            <div className="effect-trust-row">
              <span>
                <CheckCircle2 size={13} /> 4K Transparent PNG
              </span>
              <span>
                <CheckCircle2 size={13} /> 60fps WebM Video
              </span>
              <span>
                <CheckCircle2 size={13} /> GLB / OBJ / STL
              </span>
            </div>
          </div>

          <div className="effect-showcase">
            <div className="effect-before-card">
              <span className="effect-card-tag">Flat 2D SVG</span>
              <div
                className="effect-before-svg"
                dangerouslySetInnerHTML={{ __html: demoIcon.svg }}
              />
            </div>

            <span className="effect-arrow-badge" aria-hidden="true">
              <ArrowRight size={16} />
            </span>

            <div
              className="effect-after-card"
              style={{ backgroundColor: showcaseBg }}
            >
              <span className="effect-card-tag effect-card-tag-dark">{effect.name}</span>
              <Suspense fallback={<div className="viewport-loading-fallback">Loading 3D...</div>}>
                <LazyChromeViewport config={previewConfig} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content & Research Sections */}
      <div className="effect-body">
        <section className="effect-section">
          <h2>What Is {effect.name} &amp; Why Designers Use It</h2>
          <div className="effect-overview-grid">
            <div className="effect-editorial-copy">
              <h3>{effect.name} for Icons, Brand Logos &amp; UI Assets</h3>
              <p>{effect.overview}</p>
              <p>
                Whether you want to <strong>{effect.seedKeyword} icon</strong> or create a custom{' '}
                <strong>{effect.seedKeyword} logo</strong>, Luster3D delivers real-time WebGL
                extrusion, calibrated HDRI lighting, and smooth bevels directly in your browser.
                Designers use this workflow for {effect.semanticKeywords.slice(0, 3).join(', ')}, and{' '}
                {effect.bestFor}.
              </p>
            </div>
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
                <svg viewBox="0 0 200 200" width="110" height="110" aria-label="Flat 2D SVG icon">
                  <path d={PETAL_LOGO_PATH} fill="var(--text)" fillRule="evenodd" />
                </svg>
              </div>
              <div
                className="effect-featured-pane"
                style={{
                  background: showcaseBg,
                  border: '1px solid var(--border)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <span className="effect-card-tag effect-card-tag-dark">
                  After · {effect.name}
                </span>
                <svg viewBox="0 0 220 200" width="132" height="120" aria-label={`${effect.name} 3D icon`}>
                  <g transform="translate(115 104) skewY(-8) scale(0.62 0.68) translate(-100 -100)">
                    <path d={PETAL_LOGO_PATH} fill={preset.color} fillOpacity="0.35" fillRule="evenodd" />
                  </g>
                  <g transform="translate(108 97) skewY(-8) scale(0.62 0.68) translate(-100 -100)">
                    <path
                      d={PETAL_LOGO_PATH}
                      fill={preset.color}
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="2.2"
                      fillRule="evenodd"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="effect-section">
          <h2>How to Convert PNG &amp; SVG to {effect.name} Icon or Logo in 3 Steps</h2>
          <div className="effect-steps-grid">
            <div className="effect-info-card">
              <span className="effect-step-num">01</span>
              <h3>Upload Any SVG Logo or PNG Icon</h3>
              <p>
                Click <strong>Convert Now</strong> or drop any flat vector SVG logo, brand mark,
                or transparent PNG icon directly into the browser studio.
              </p>
            </div>
            <div className="effect-info-card">
              <span className="effect-step-num">02</span>
              <h3>Customize Depth &amp; {effect.name} Finish</h3>
              <p>
                {effect.materialNote} Fine-tune 3D thickness, edge roundness, inflate puffiness,
                reflection angle, and tint color for {effect.semanticKeywords[3] ?? effect.bestFor}.
              </p>
            </div>
            <div className="effect-info-card">
              <span className="effect-step-num">03</span>
              <h3>Export 4K PNG, Video, or GLB</h3>
              <p>
                Download crisp high-resolution transparent PNGs, looping WebM animations, or
                ready-to-use GLB, OBJ, and STL 3D models.
              </p>
            </div>
          </div>
        </section>

        <section className="effect-section">
          <h2>Before &amp; After: 2D SVG to {effect.name}</h2>
          <div className="effect-featured-compare">
            <div className="effect-featured-pane">
              <span className="effect-card-tag">Before · Flat 2D SVG / PNG</span>
              <div
                className="effect-before-svg"
                dangerouslySetInnerHTML={{ __html: SAMPLE_ICONS[0].svg }}
              />
            </div>
            <div
              className="effect-featured-pane effect-featured-after"
              style={{ backgroundColor: showcaseBg }}
            >
              <span className="effect-card-tag effect-card-tag-dark">
                After · {effect.name}
              </span>
              <Suspense fallback={<div className="viewport-loading-fallback">Loading 3D...</div>}>
                <LazyChromeViewport
                  config={{
                    ...previewConfig,
                    svgContent: SAMPLE_ICONS[0].svg,
                  }}
                />
              </Suspense>
            </div>
          </div>
        </section>

        <section className="effect-section">
          <h2>{effect.name}: Luster3D vs Traditional 3D Tools</h2>
          <div className="effect-compare-grid">
            <div className="effect-info-card">
              <h3>Luster3D Browser Converter</h3>
              <p>
                Instant 1-click <strong>{effect.seedKeyword}</strong> workflow in your browser.
                Pre-calibrated HDRI softboxes, automatic UV mapping, transparent 4K PNG export,
                and zero installation.
              </p>
            </div>
            <div className="effect-info-card">
              <h3>Blender / Cinema 4D</h3>
              <p>
                Requires manual SVG path cleanup, extrusion bevel modifiers, node-based shader
                trees, HDRI setup, and multi-minute Cycles/Octane rendering for each icon.
              </p>
            </div>
          </div>
        </section>

        <section className="effect-section">
          <h2>Best Use Cases &amp; Export Formats for {effect.name}</h2>
          <div className="effect-specs-grid">
            <div className="effect-info-card">
              <Layers size={18} />
              <h3>Best For</h3>
              <p>{effect.bestFor}</p>
            </div>
            <div className="effect-info-card">
              <Sparkles size={18} />
              <h3>PBR Material Engine</h3>
              <p>{effect.materialNote}</p>
            </div>
            <div className="effect-info-card">
              <ShieldCheck size={18} />
              <h3>100% Private &amp; Browser-Based</h3>
              <p>
                No Blender, Cinema 4D, or server uploads required. Your SVG paths and logos stay
                securely on your device.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs for Google Rich Snippets */}
        <section className="effect-section">
          <h2>Frequently Asked Questions</h2>
          <div className="effect-faq-list">
            {effect.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`effect-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="effect-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <span className="effect-faq-icon" aria-hidden="true">
                      <ChevronDown size={15} />
                    </span>
                  </button>
                  {isOpen && <p className="effect-faq-answer">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Internal Links Directory in Icons-Style Hairline Bento Grid */}
        <section className="effect-section">
          <h2>Explore More 3D Effect Converters</h2>
          <div className="tp-bento-grid tp-bento-bordered" data-cols={3}>
            {EFFECT_SEO_PAGES.map((item) => (
              <a
                key={item.slug}
                href={`${basePath}/effect/${item.slug}`}
                className={`tp-bento-cell ${item.slug === effect.slug ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectEffectPage(item);
                }}
              >
                <span className="tp-cell-badge">3D Effect</span>
                <span
                  className="tp-effect-cell-orb"
                  style={{ background: getPresetById(item.presetId).swatch }}
                />
                <div className="tp-cell-pill">
                  <strong>{item.name}</strong>
                </div>
              </a>
            ))}
          </div>
        </section>

        {footer}
      </div>
    </div>
  );
};
