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
            <div className="effect-overview-media">
              <img
                src={`${basePath}/featured-before-after.jpg`}
                alt={`Before and After: Convert 2D SVG & PNG to ${effect.name} Icon`}
                className="effect-overview-img"
                loading="lazy"
              />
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
                {effect.materialNote} Fine-tune 3D thickness, edge roundness, reflection angle,
                and tint color for {effect.semanticKeywords[3] ?? effect.bestFor}.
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
