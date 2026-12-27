import React, { useState } from 'react';
import { ArrowRight, Sparkles, Layers, Box, Download, ChevronDown } from 'lucide-react';
import { EFFECT_SEO_PAGES, EffectSeoPage } from '../engine/effectsSeo';
import { SAMPLE_ICONS, SampleIcon } from '../engine/sampleIcons';
import { CopperOrbitIcon } from './CopperOrbitIcon';

interface HomePageProps {
  basePath: string;
  onOpenStudio: () => void;
  onOpenIcons: () => void;
  onSelectIcon: (icon: SampleIcon) => void;
  onSelectEffect: (effect: EffectSeoPage) => void;
  footer: React.ReactNode;
}

const HOME_BENTO_TILES = [
  {
    id: 'studio',
    title: '3D Icon Studio',
    desc: 'Convert any SVG or PNG into 3D in real time.',
    Icon: Sparkles,
  },
  {
    id: 'effects',
    title: '15+ 3D Effects',
    desc: 'Liquid Glass, Prism, Soft Clay, Neon & Chrome.',
    Icon: Layers,
  },
  {
    id: 'icons',
    title: '40+ 3D Icons',
    desc: 'Brand logos & UI icons ready to customize.',
    Icon: Box,
  },
  {
    id: 'export',
    title: 'PNG, WebM & GLB',
    desc: 'Export transparent PNG, animated WebM & 3D mesh.',
    Icon: Download,
  },
];

const HOME_FAQS = [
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

export const HomePage: React.FC<HomePageProps> = ({
  basePath,
  onOpenStudio,
  onOpenIcons,
  onSelectIcon,
  onSelectEffect,
  footer,
}) => {
  const featuredIcons = SAMPLE_ICONS.slice(0, 8);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="tp-home-scroll">
      {/* TypePair-style Hero + 4-Tile Bento */}
      <section className="tp-home-hero">
        <div className="tp-home-hero-inner">
          <div className="tp-home-hero-copy">
            <span className="effect-kicker">
              <Sparkles size={12} />
              <span>Free Browser 3D Studio</span>
            </span>
            <h1>
              Convert Flat Icons into <em>Luster</em> 3D Marks
            </h1>
            <p className="effect-hero-desc">
              Turn any SVG logo, PNG icon, or custom text into glossy 3D Liquid Glass, Copper,
              Neon, and Soft Clay assets—with transparent PNG, WebM video, and GLB export.
            </p>
            <div className="effect-hero-actions">
              <button
                type="button"
                className="effect-cta-primary"
                onClick={onOpenStudio}
              >
                <span>Open 3D Studio</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="effect-cta-secondary"
                onClick={() => onSelectEffect(EFFECT_SEO_PAGES[0])}
              >
                <span>Explore 3D Effects</span>
              </button>
            </div>
          </div>

          <div className="tp-home-bento">
            {HOME_BENTO_TILES.map(({ id, title, desc, Icon }) => (
              <button
                key={id}
                type="button"
                className="tp-home-tile"
                onClick={() => {
                  if (id === 'icons') onOpenIcons();
                  else if (id === 'effects') onSelectEffect(EFFECT_SEO_PAGES[0]);
                  else onOpenStudio();
                }}
              >
                <span className="tp-home-tile-icon">
                  <Icon size={16} />
                </span>
                <strong>{title}</strong>
                <span>{desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="tp-home-body">
        {/* Curated 3D Icons Bento Grid */}
        <section className="effect-section">
          <div className="tp-section-head">
            <h2>Curated 3D Icons &amp; Brand Logos</h2>
            <button
              type="button"
              className="tp-text-link"
              onClick={onOpenIcons}
            >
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

        {/* What Luster3D Does */}
        <section className="effect-section">
          <h2>What Luster3D Does</h2>
          <div className="effect-editorial-copy">
            <p>
              Luster3D is a browser-based 3D icon maker that extrudes flat 2D vector and raster
              graphics into physically based 3D objects. Drop an SVG logo, upload a PNG icon, pick
              from 40 built-in brand and UI marks, or type custom 3D text, and Luster3D builds a
              beveled 3D mesh directly in WebGL without requiring desktop 3D software.
            </p>
            <p>
              You can style your model with 96 material presets across 17 categories—including
              Liquid Glass, Liquid Chrome, Copper, Solar Gold, Soft Clay, Hard Enamel, Carbon
              Fibre, and Natural Wood—and fine-tune extrusion depth, bevel, shine, environment
              rotation, and background color in real time. Free exports cover 512px and 1024px
              transparent PNGs, 720p 30fps WebM loops, and .glb 3D models.
            </p>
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
                Drag and drop an SVG or PNG file, paste raw SVG code, type custom text, or choose
                from 40 curated icons and 8 geometric shapes in the studio sidebar.
              </p>
            </div>
            <div className="effect-info-card">
              <span className="effect-step-num">STEP 02</span>
              <h3>Apply Materials &amp; Lighting</h3>
              <p>
                Pick any of the 96 PBR material presets, adjust extrusion depth and bevel, rotate
                the studio environment, or enable Orbit, Spin, Tumble, Reveal, or Pulse motion.
              </p>
            </div>
            <div className="effect-info-card">
              <span className="effect-step-num">STEP 03</span>
              <h3>Export PNG, WebM, or GLB</h3>
              <p>
                Download a transparent PNG render (up to 1024px free), record a looping WebM video,
                or export a .glb 3D mesh for Blender, Three.js, and web projects.
              </p>
            </div>
          </div>
        </section>

        {/* Real Examples */}
        <section className="effect-section">
          <h2>Real 2D-to-3D Examples</h2>
          <div className="effect-overview-media">
            <img
              src={`${basePath}/featured-before-after.jpg`}
              alt="Side-by-side comparison of a flat 2D vector icon converted into a 3D Copper and Liquid Glass icon in Luster3D"
              className="effect-overview-img"
              loading="lazy"
            />
          </div>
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
              , or open any icon from the{' '}
              <a
                href={`${basePath}/icons`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenIcons();
                }}
              >
                40+ 3D Icons Directory
              </a>{' '}
              directly in the studio.
            </p>
          </div>
        </section>

        {/* Use Cases */}
        <section className="effect-section">
          <h2>Common Use Cases</h2>
          <div className="effect-specs-grid">
            <a href={`${basePath}/3d-app-icon-maker/`} className="effect-info-card">
              <h3>3D App Icon Maker</h3>
              <p>
                Turn flat product marks and app badges into tactile 3D renders with beveled
                squircles and transparent backgrounds.
              </p>
            </a>
            <a href={`${basePath}/spinning-logo/`} className="effect-info-card">
              <h3>3D Spinning Logo</h3>
              <p>
                Record looping WebM animations with Orbit, Spin, Tumble, Reveal, and Pulse motion
                for hero sections and social posts.
              </p>
            </a>
            <a href={`${basePath}/svg-to-3d/`} className="effect-info-card">
              <h3>SVG Logo to 3D Model</h3>
              <p>
                Extrude clean vector paths into beveled 3D meshes and export .glb files straight
                into Blender, Three.js, or Webflow.
              </p>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="effect-section">
          <h2>Frequently Asked Questions</h2>
          <div className="effect-faq-list">
            {HOME_FAQS.map((item, idx) => {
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

        {footer}
      </div>
    </div>
  );
};
