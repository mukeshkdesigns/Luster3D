import React, { useState } from 'react';
import {
  ChevronDown,
  Smartphone,
  Layers,
  Box,
  Film,
  Globe,
  CheckCircle2,
  ArrowUp,
  Upload,
  Palette,
  RotateCw,
  Sun,
  Square,
  Share2,
  Presentation,
  LucideIcon,
} from 'lucide-react';
import { USE_CASE_PAGES, UseCasePageData } from '../engine/useCasePages';

interface UseCaseSectionsProps {
  page: UseCasePageData;
  basePath: string;
  onNavigateHome: () => void;
  onSelectUseCase: (page: UseCasePageData) => void;
  footer: React.ReactNode;
}

function renderWorkflowIllustration(slug: UseCasePageData['slug']) {
  if (slug === '3d-app-icon-maker') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="uc-illustration-svg"
        role="img"
        aria-label="3D app icon with glass finish made from an SVG"
      >
        <defs>
          <linearGradient id="tileGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#93c5fd" />
          </linearGradient>
        </defs>
        <rect x="20" y="62" width="84" height="84" rx="18" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M62 86l4.8 10.2 11.2 1.6-8.1 7.9 1.9 11.2L62 111.6l-9.8 5.3 1.9-11.2-8.1-7.9 11.2-1.6L62 86z" fill="currentColor" fillOpacity="0.7" />
        <text x="62" y="168" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">Flat SVG / PNG</text>

        <path d="M122 104h38m0 0l-7-6m7 6l-7 6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="184" y="42" width="126" height="126" rx="34" fill="#991b1b" transform="translate(8, 10)" opacity="0.35" />
        <rect x="184" y="42" width="126" height="126" rx="34" fill="url(#tileGrad)" />
        <rect x="188" y="46" width="118" height="118" rx="31" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M247 74l7.8 16.5 18.2 2.6-13.2 12.8 3.1 18.1-15.9-8.5-15.9 8.5 3.1-18.1-13.2-12.8 18.2-2.6L247 74z" fill="url(#logoGrad)" />
        <text x="247" y="194" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">3D App Icon Tile</text>
      </svg>
    );
  }

  if (slug === 'spinning-logo') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="uc-illustration-svg"
        role="img"
        aria-label="Illustration showing a 3D logo spinning around a 360 degree axis for WebM export"
      >
        <defs>
          <linearGradient id="spinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="148" rx="108" ry="26" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="6 5" />
        <path d="M276 140l12 8-12 8" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="180,40 226,72 208,128 152,128 134,72" fill="url(#spinGrad)" />
        <polygon points="180,40 226,72 180,88 134,72" fill="#ffffff" fillOpacity="0.35" />
        <text x="180" y="196" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">360° Orbit · Spin · Tumble · WebM Loop</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      className="uc-illustration-svg"
      role="img"
      aria-label="Illustration showing 2D vector SVG paths extruded into a 3D GLB mesh"
    >
      <defs>
        <linearGradient id="copperGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="55%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
      </defs>
      <polygon points="68,60 110,84 110,132 68,156 26,132 26,84" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
      <circle cx="68" cy="60" r="3" fill="currentColor" />
      <circle cx="110" cy="84" r="3" fill="currentColor" />
      <circle cx="110" cy="132" r="3" fill="currentColor" />
      <circle cx="68" cy="156" r="3" fill="currentColor" />
      <text x="68" y="184" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">Vector SVG Paths</text>

      <path d="M132 108h36m0 0l-7-6m7 6l-7 6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <polygon points="246,50 294,78 294,134 246,162 198,134 198,78" fill="url(#copperGrad)" />
      <polygon points="246,50 294,78 246,106 198,78" fill="#ffffff" fillOpacity="0.28" />
      <text x="246" y="184" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">Beveled 3D Mesh (.GLB)</text>
    </svg>
  );
}

const APP_ICON_STYLES = [
  {
    finish: 'Glossy',
    look: 'Bright reflections',
    goodFor: 'Games, social and creative apps',
    swatch: 'linear-gradient(135deg, #ef4444, #b91c1c, #fecaca)',
  },
  {
    finish: 'Matte',
    look: 'Soft and calm',
    goodFor: 'Wellness, education, productivity',
    swatch: 'linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8)',
  },
  {
    finish: 'Glass',
    look: 'Clear and layered',
    goodFor: 'Utilities, landing page heroes',
    swatch: 'linear-gradient(135deg, #ffffff, #e0f2fe, #93c5fd)',
  },
];

const APP_ICON_SIZES = [
  {
    where: 'iOS and App Store',
    size: '1024 × 1024 px',
    notes: 'Solid, square corners; Apple applies the mask',
  },
  {
    where: 'Google Play listing',
    size: '512 × 512 px',
    notes: 'Full square; Google Play rounds the corners',
  },
  {
    where: 'Website or mockup',
    size: '512 px or larger',
    notes: 'Transparent or solid, any corner style',
  },
];

const USE_CASES_BY_SLUG: Record<
  UseCasePageData['slug'],
  { Icon: LucideIcon; title: string; body: string }[]
> = {
  '3d-app-icon-maker': [
    {
      Icon: Smartphone,
      title: 'iOS & Android Store Artwork',
      body: 'Export 1024 × 1024 px solid renders for App Store listings or 512 × 512 px icons for Google Play.',
    },
    {
      Icon: Layers,
      title: 'SaaS Websites & Mockups',
      body: 'Export transparent PNGs with no watermark to drop straight into Figma, Framer, or landing pages.',
    },
    {
      Icon: Box,
      title: 'Interactive 3D Web Badges',
      body: 'Download your finished tile and raised logo as a single .glb mesh for Three.js or React Three Fiber.',
    },
  ],
  'spinning-logo': [
    {
      Icon: Film,
      title: 'Video intros',
      body: 'Open a clip with your mark.',
    },
    {
      Icon: Globe,
      title: 'Websites',
      body: 'Add movement to a hero section.',
    },
    {
      Icon: Share2,
      title: 'Social media',
      body: 'Make a short brand post.',
    },
    {
      Icon: Presentation,
      title: 'Presentations',
      body: 'Give the title slide some depth.',
    },
  ],
  'svg-to-3d': [
    {
      Icon: Box,
      title: 'Three.js & React Three Fiber',
      body: 'Export clean .glb meshes with PBR material properties ready to drop into interactive web scenes.',
    },
    {
      Icon: Layers,
      title: 'Blender & 3D Prototyping',
      body: 'Skip manual path cleanup—extrude SVG logos with adjustable depth and bevel, then refine or render in Blender.',
    },
    {
      Icon: CheckCircle2,
      title: 'Print & Universal Formats',
      body: 'Use free .glb exports for real-time 3D, or unlock .obj and .stl in Pro mode for universal 3D and 3D-printing workflows.',
    },
  ],
};

const PETAL_LOGO_PATH =
  'M100.17 25.14C104.27 23.12 107.5 17.93 111.38 15.22C122.7 7.32 137.94 5.7 150.73 10.79C155.34 12.62 168.74 19.14 166.03 25.5C164.39 29.37 152.97 39.02 149.41 42.58C140.62 51.36 122.99 71.81 112.94 76.78C106.7 79.87 99.37 80.42 92.61 78.85C80.16 75.95 68.32 60.31 59.42 51.41C52.87 44.85 46.31 38.3 39.76 31.74C37.65 29.63 33.43 26.78 33.42 23.5C33.39 18.88 41.22 14.64 44.71 12.86C57.32 6.42 73.1 5.89 85.52 13.31C88.89 15.32 98.16 24.68 100.17 25.14ZM25.13 99.83C23.13 95.76 17.99 92.4 15.25 88.58C7.18 77.29 5.93 62.1 10.8 49.28C12.32 45.26 19.1 31.99 24.52 33.6C28.42 34.77 38.61 46.61 42.08 50.09C51.02 59.03 71.69 76.85 76.76 87.09C79.78 93.2 80.29 100.44 78.85 107.07C76.07 119.89 59.7 132.28 50.58 141.41C44.24 147.74 37.91 154.07 31.58 160.41C29.47 162.51 26.77 166.5 23.5 166.53C19.28 166.58 15.58 159.88 13.75 156.76C6.25 143.98 5.9 127.69 13.2 114.7C15.28 111 24.6 102.11 25.13 99.83ZM174.85 100.17C176.91 104.26 181.99 107.56 184.72 111.44C192.63 122.69 194 137.65 189.22 150.4C187.48 155.04 180.83 168.69 174.49 166.04C170.58 164.41 160.67 152.69 157.07 149.09C148.36 140.38 128.11 122.93 123.23 112.92C120.24 106.79 119.53 99.32 121.18 92.69C124.36 79.87 139.72 68.27 148.91 59.08C155.35 52.63 161.79 46.18 168.24 39.74C170.35 37.63 173.21 33.4 176.5 33.42C180.76 33.44 184.41 40.08 186.28 43.22C193.78 55.76 194.33 72.84 186.68 85.51C184.66 88.86 175.32 98.15 174.85 100.17ZM100.17 174.86C97.03 175.58 90.57 183.59 86.94 185.78C74.28 193.42 58.08 194.31 44.95 187.21C41.44 185.32 33.44 181.2 33.42 176.5C33.4 173.14 37.75 170.21 39.9 168.06C46.29 161.68 52.68 155.29 59.07 148.9C68.19 139.78 79.92 124.26 92.67 121.17C99.35 119.55 106.75 120.22 112.92 123.23C122.9 128.1 140.55 148.53 149.26 157.24C152.83 160.81 164.42 170.61 166.04 174.49C168.72 180.91 155.06 187.4 150.45 189.26C137.9 194.32 122.47 192.56 111.43 184.74C107.57 182.01 104.26 176.89 100.17 174.86Z';

export const UseCaseSections: React.FC<UseCaseSectionsProps> = ({
  page,
  basePath,
  onNavigateHome,
  onSelectUseCase,
  footer,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activeEditStep, setActiveEditStep] = useState<number>(0);
  const siblingPages = USE_CASE_PAGES.filter((p) => p.slug !== page.slug);
  const useCases = USE_CASES_BY_SLUG[page.slug];
  const isAppIcon = page.slug === '3d-app-icon-maker';
  const isSpinningLogo = page.slug === 'spinning-logo';

  const scrollToStudio = () => {
    document.querySelector('.home2-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
    <div className="tp-home-body home2-content">
      {/* Primary H1 & Hero Intro + SVG Illustration */}
      <section className="effect-section home2-intro">
        <div className="uc-overview-grid">
          <div className="uc-overview-copy">
            <h1 className="home2-h1">{page.h1}</h1>
            <div className="effect-editorial-copy">
              <p>{page.heroSubtitle}</p>
            </div>
            <div>
              <button
                type="button"
                className="effect-cta-primary"
                onClick={scrollToStudio}
              >
                <ArrowUp size={14} />
                <span>{page.preset.ctaLabel}</span>
              </button>
            </div>
          </div>

          <div className="uc-visual-card">
            {isAppIcon ? (
              <img
                src={`${basePath}/app-icon-hero-illustration.webp`}
                alt="3D app icon with glossy finish made from a flat SVG or PNG in Luster3D"
                className="uc-illustration-img"
                loading="lazy"
              />
            ) : (
              renderWorkflowIllustration(page.slug)
            )}
          </div>
        </div>
      </section>

      {/* Steps Showcase Section */}
      {isSpinningLogo ? (
        <>
          <section className="effect-section">
            <h2>How to make a 3D spinning logo</h2>
            <div className="effect-steps-grid">
              {[Upload, Palette, RotateCw].map((StepIcon, idx) => {
                const step = page.steps[idx];
                if (!step) return null;
                return (
                  <div key={step.title} className="effect-info-card">
                    <span className="uc-card-icon">
                      <StepIcon size={16} />
                    </span>
                    <h3>
                      {idx + 1}. {step.title}
                    </h3>
                    <p>{step.body}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="effect-section">
            <h2>Spinning logo styles</h2>
            <div className="uc-spin-styles-grid">
              {[
                {
                  name: 'Liquid Glass',
                  desc: 'Light and modern, for software brands.',
                  grad: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 48%, #93c5fd 100%)',
                },
                {
                  name: 'Chrome Liquid',
                  desc: 'Sharp and solid, for tech and hardware.',
                  grad: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 45%, #334155 100%)',
                },
                {
                  name: 'Glossy Jelly',
                  desc: 'Bright and playful, for creators and games.',
                  grad: 'linear-gradient(135deg, #38bdf8 0%, #2563eb 55%, #1d4ed8 100%)',
                },
                {
                  name: 'Soft Clay',
                  desc: 'Calm and clean, for studios and wellness brands.',
                  grad: 'linear-gradient(135deg, #93c5fd 0%, #60a5fa 55%, #3b82f6 100%)',
                },
              ].map((style, idx) => (
                <div key={style.name} className="uc-spin-style-card">
                  <div className="uc-spin-loop-stage" aria-hidden="true">
                    <div
                      className="uc-spin-loop-mark"
                      style={{
                        animationDelay: `${idx * -0.9}s`,
                      }}
                    >
                      <svg viewBox="0 0 200 200" width="64" height="64">
                        <defs>
                          <linearGradient id={`spinStyleGrad-${idx}`} x1="0" y1="0" x2="1" y2="1">
                            <stop
                              offset="0%"
                              stopColor={
                                idx === 0 ? '#f8fafc' : idx === 1 ? '#ffffff' : idx === 2 ? '#38bdf8' : '#93c5fd'
                              }
                            />
                            <stop
                              offset="100%"
                              stopColor={
                                idx === 0 ? '#93c5fd' : idx === 1 ? '#475569' : idx === 2 ? '#1d4ed8' : '#3b82f6'
                              }
                            />
                          </linearGradient>
                        </defs>
                        <path
                          d={PETAL_LOGO_PATH}
                          fill={`url(#spinStyleGrad-${idx})`}
                          fillRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <h3>{style.name}</h3>
                  <p>{style.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="effect-section">
            <h2>Customize your logo spinner</h2>
            <div className="uc-4col-grid">
              {[
                {
                  Icon: Palette,
                  title: 'Material',
                  body: 'Change color, roughness and metalness.',
                },
                {
                  Icon: Sun,
                  title: 'Lighting',
                  body: 'Pick a studio preset and set the reflection angle.',
                },
                {
                  Icon: Layers,
                  title: 'Depth',
                  body: 'Adjust 3D Thickness and Edge Roundness.',
                },
                {
                  Icon: Square,
                  title: 'Background',
                  body: 'Use a solid color or Transparent.',
                },
              ].map(({ Icon, title, body }) => (
                <div key={title} className="effect-info-card">
                  <span className="uc-card-icon">
                    <Icon size={16} />
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="effect-section">
          <h2>{isAppIcon ? 'How to make a 3D app icon in Luster3D' : 'How It Works in 3 Steps'}</h2>
          <div className="uc-howto-showcase">
          <div className="uc-howto-stage">
            <div className="uc-howto-diagram">
              {activeStep === 0 && (
                <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                  <rect x="24" y="48" width="152" height="102" rx="12" fill="#111111" stroke="#52525b" strokeDasharray="4 3" strokeWidth="1.5" />
                  <path d="M100 78v22m0-22l-7 7m7-7l7 7" stroke="#e4e4e7" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="100" y="122" textAnchor="middle" fontSize="11" fill="#e4e4e7">Drop SVG or PNG</text>
                  <path d="M188 100h26m0 0l-5-4m5 4l-5 4" stroke="#a1a1aa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="226" y="34" width="130" height="130" rx="16" fill="#09090b" stroke="#27272a" />
                  <g transform="translate(256, 64) scale(0.35)">
                    <path d={PETAL_LOGO_PATH} fill="#e4e4e7" fillRule="evenodd" />
                  </g>
                  <text x="190" y="198" textAnchor="middle" fontSize="10" fill="#a1a1aa">Import SVG / PNG or choose Icons</text>
                </svg>
              )}
              {activeStep === 1 && (
                <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                  <rect x="44" y="40" width="124" height="124" rx="32" fill="#111111" stroke="#52525b" strokeWidth="1.5" />
                  <rect x="48" y="44" width="116" height="116" rx="29" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
                  <g transform="translate(71, 67) scale(0.35)">
                    <path d={PETAL_LOGO_PATH} fill="#e4e4e7" fillRule="evenodd" />
                  </g>
                  <rect x="194" y="34" width="154" height="146" rx="12" fill="#18181b" stroke="#27272a" />
                  <text x="208" y="54" fontSize="10.5" fontWeight="600" fill="#fafafa">App Icon Tile</text>
                  <rect x="208" y="64" width="40" height="18" rx="5" fill="#27272a" stroke="#52525b" />
                  <text x="228" y="76" textAnchor="middle" fontSize="9" fill="#fafafa">Glossy</text>
                  <rect x="252" y="64" width="40" height="18" rx="5" fill="#111111" stroke="#27272a" />
                  <text x="272" y="76" textAnchor="middle" fontSize="9" fill="#a1a1aa">Matte</text>
                  <rect x="296" y="64" width="38" height="18" rx="5" fill="#111111" stroke="#27272a" />
                  <text x="315" y="76" textAnchor="middle" fontSize="9" fill="#a1a1aa">Glass</text>
                  <rect x="208" y="92" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                  <rect x="208" y="92" width="70" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="277" y="96" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                  <text x="215" y="106" fontSize="8.5" fill="#e4e4e7">Tile Roundness</text>
                  <text x="328" y="106" textAnchor="end" fontSize="8.5" fill="#a1a1aa">55%</text>
                  <rect x="208" y="120" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                  <rect x="208" y="120" width="52" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="259" y="124" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                  <text x="215" y="134" fontSize="8.5" fill="#e4e4e7">Tile Thickness</text>
                  <text x="328" y="134" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.22</text>
                  <rect x="208" y="148" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                  <rect x="208" y="148" width="24" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="231" y="152" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                  <text x="215" y="162" fontSize="8.5" fill="#e4e4e7">Logo Distance</text>
                  <text x="328" y="162" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.00</text>
                </svg>
              )}
              {activeStep === 2 && (
                <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="stepPrism" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="35%" stopColor="#c084fc" />
                      <stop offset="68%" stopColor="#f472b6" />
                      <stop offset="100%" stopColor="#fde047" />
                    </linearGradient>
                  </defs>
                  <rect x="44" y="40" width="124" height="124" rx="32" fill="#111111" stroke="#3f3f46" strokeWidth="1.5" />
                  <rect x="48" y="44" width="116" height="116" rx="29" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.2" />
                  <g transform="translate(71, 67) scale(0.35)">
                    <path d={PETAL_LOGO_PATH} fill="url(#stepPrism)" fillRule="evenodd" />
                  </g>
                  <rect x="194" y="34" width="154" height="146" rx="12" fill="#18181b" stroke="#27272a" />
                  <text x="208" y="54" fontSize="10.5" fontWeight="600" fill="#fafafa">Material</text>
                  <rect x="208" y="64" width="26" height="26" rx="6" fill="#e0f2fe" />
                  <rect x="240" y="64" width="26" height="26" rx="6" fill="url(#stepPrism)" stroke="#ffffff" strokeWidth="1.8" />
                  <rect x="272" y="64" width="26" height="26" rx="6" fill="#3b82f6" />
                  <rect x="304" y="64" width="26" height="26" rx="6" fill="#ea580c" />
                  <rect x="208" y="100" width="126" height="24" rx="6" fill="#111111" stroke="#27272a" />
                  <rect x="208" y="100" width="38" height="24" rx="6" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="245" y="105" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                  <text x="215" y="115" fontSize="8.5" fill="#e4e4e7">Roughness</text>
                  <text x="328" y="115" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.22</text>
                  <rect x="208" y="130" width="126" height="24" rx="6" fill="#111111" stroke="#27272a" />
                  <rect x="208" y="130" width="76" height="24" rx="6" fill="#ffffff" fillOpacity="0.1" />
                  <rect x="283" y="135" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                  <text x="215" y="145" fontSize="8.5" fill="#e4e4e7">Metalness</text>
                  <text x="328" y="145" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.60</text>
                  <text x="208" y="170" fontSize="8.5" fill="#71717a">Frosted Rainbow · Lighting</text>
                </svg>
              )}
              {activeStep >= 3 && (
                <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="stepExportPrism" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="35%" stopColor="#c084fc" />
                      <stop offset="68%" stopColor="#f472b6" />
                      <stop offset="100%" stopColor="#fde047" />
                    </linearGradient>
                  </defs>
                  <rect x="24" y="22" width="332" height="176" rx="14" fill="#18181b" stroke="#3f3f46" strokeWidth="1.2" />
                  <rect x="38" y="36" width="144" height="148" rx="10" fill="#09090b" stroke="#27272a" />
                  <rect x="64" y="64" width="92" height="92" rx="24" fill="#111111" stroke="#3f3f46" strokeWidth="1.2" />
                  <g transform="translate(85, 85) scale(0.25)">
                    <path d={PETAL_LOGO_PATH} fill="url(#stepExportPrism)" fillRule="evenodd" />
                  </g>
                  <text x="196" y="48" fontSize="11" fontWeight="600" fill="#fafafa">Export 3D Icon</text>
                  <text x="196" y="68" fontSize="8" fill="#a1a1aa">Format</text>
                  <rect x="248" y="57" width="96" height="17" rx="5" fill="#111111" stroke="#27272a" />
                  <rect x="250" y="59" width="30" height="13" rx="3.5" fill="#27272a" />
                  <text x="265" y="68.5" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#fafafa">Image</text>
                  <text x="296" y="68.5" textAnchor="middle" fontSize="7.5" fill="#71717a">Video</text>
                  <text x="328" y="68.5" textAnchor="middle" fontSize="7.5" fill="#71717a">3D</text>
                  <text x="196" y="94" fontSize="8" fill="#a1a1aa">Size</text>
                  <rect x="248" y="83" width="96" height="17" rx="5" fill="#111111" stroke="#27272a" />
                  <rect x="272" y="85" width="26" height="13" rx="3.5" fill="#27272a" />
                  <text x="260" y="94.5" textAnchor="middle" fontSize="7.5" fill="#71717a">512</text>
                  <text x="285" y="94.5" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#fafafa">1024</text>
                  <text x="310" y="94.5" textAnchor="middle" fontSize="7.5" fill="#71717a">2K</text>
                  <text x="332" y="94.5" textAnchor="middle" fontSize="7.5" fill="#71717a">4K</text>
                  <text x="196" y="120" fontSize="7.8" fill="#a1a1aa">Background</text>
                  <rect x="248" y="109" width="96" height="17" rx="5" fill="#111111" stroke="#27272a" />
                  <rect x="250" y="111" width="42" height="13" rx="3.5" fill="#27272a" />
                  <text x="271" y="120.5" textAnchor="middle" fontSize="7" fontWeight="600" fill="#fafafa">Current</text>
                  <text x="318" y="120.5" textAnchor="middle" fontSize="6.8" fill="#71717a">Transparent</text>
                  <rect x="198" y="156" width="144" height="24" rx="7" fill="#fafafa" />
                  <text x="270" y="171.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#09090b">Download 1024px PNG</text>
                </svg>
              )}
            </div>
          </div>

          <div className="uc-howto-steps">
            {page.steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button
                  key={step.title}
                  type="button"
                  className={`uc-howto-step ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveStep(i)}
                >
                  <span className="uc-howto-num">{i + 1}</span>
                  <span className="uc-howto-step-copy">
                    <strong>{step.title}</strong>
                    <span>{step.body}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* App Icon Specific: 3D Icon Styles Table */}
      {isAppIcon && (
        <section className="effect-section">
          <h2>3D icon styles for your app</h2>
          <div className="uc-table-wrap">
            <table className="uc-table">
              <thead>
                <tr>
                  <th>Tile finish</th>
                  <th>Look</th>
                  <th>Good for</th>
                </tr>
              </thead>
              <tbody>
                {APP_ICON_STYLES.map((row) => (
                  <tr key={row.finish}>
                    <td>
                      <span className="uc-style-cell">
                        <span className="uc-style-swatch" style={{ background: row.swatch }} />
                        <strong>{row.finish}</strong>
                      </span>
                    </td>
                    <td>{row.look}</td>
                    <td>{row.goodFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="effect-editorial-copy">
            <p>
              Beyond the tile, the Material panel styles your logo with effects such as Frosted
              Rainbow. Fine-tune it with Tint Color, Roughness and Metalness.
            </p>
          </div>
        </section>
      )}

      {/* Overview / Edit Section */}
      <section className="effect-section">
        <h2>{page.overviewHeading}</h2>
        <div className="effect-editorial-copy">
          {page.overviewParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {isAppIcon && (
          <>
            <div className="uc-howto-showcase uc-howto-showcase-reversed">
              <div className="uc-howto-steps">
                {[
                  {
                    title: 'Shape the depth',
                    body: 'Use 3D Thickness and Edge Roundness to go from a flat, crisp mark to a soft, rounded one.',
                  },
                  {
                    title: 'Light it like a studio',
                    body: 'Pick a studio or color lighting preset, set the Reflection Angle and adjust Bloom & Glow and Light Strength.',
                  },
                  {
                    title: 'Choose the background',
                    body: 'Use a solid color or switch to Transparent.',
                  },
                  {
                    title: 'Frame it for any use',
                    body: 'Preview in 1:1, 4:3, 16:9 or 9:16, and turn Motion on to see it move.',
                  },
                ].map((item, i) => {
                  const isActive = activeEditStep === i;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      className={`uc-howto-step ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveEditStep(i)}
                    >
                      <span className="uc-howto-num">{i + 1}</span>
                      <span className="uc-howto-step-copy">
                        <strong>{item.title}</strong>
                        <span>{item.body}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="uc-howto-stage">
                <div className="uc-howto-diagram">
                  {activeEditStep === 0 && (
                    <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="editPrism0" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="35%" stopColor="#c084fc" />
                          <stop offset="68%" stopColor="#f472b6" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                      </defs>
                      <rect x="44" y="40" width="124" height="124" rx="32" fill="#111111" stroke="#3f3f46" strokeWidth="1.5" />
                      <g transform="translate(71, 67) scale(0.35)">
                        <path d={PETAL_LOGO_PATH} fill="url(#editPrism0)" fillRule="evenodd" />
                      </g>
                      <rect x="194" y="42" width="154" height="120" rx="12" fill="#18181b" stroke="#27272a" />
                      <text x="208" y="62" fontSize="10" fontWeight="600" fill="#fafafa">Geometry &amp; Bevel</text>
                      <rect x="208" y="76" width="126" height="24" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="208" y="76" width="54" height="24" rx="6" fill="#ffffff" fillOpacity="0.1" />
                      <rect x="261" y="81" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                      <text x="215" y="91" fontSize="8.5" fill="#e4e4e7">3D Thickness</text>
                      <text x="328" y="91" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.22</text>
                      <rect x="208" y="108" width="126" height="24" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="208" y="108" width="72" height="24" rx="6" fill="#ffffff" fillOpacity="0.1" />
                      <rect x="279" y="113" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                      <text x="215" y="123" fontSize="8.5" fill="#e4e4e7">Edge Roundness</text>
                      <text x="328" y="123" textAnchor="end" fontSize="8.5" fill="#a1a1aa">0.14</text>
                    </svg>
                  )}
                  {activeEditStep === 1 && (
                    <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="editPrism1" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="35%" stopColor="#c084fc" />
                          <stop offset="68%" stopColor="#f472b6" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                        <radialGradient id="editRimGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.12" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="editTileSheen" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                          <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.18" />
                        </linearGradient>
                      </defs>
                      <circle cx="106" cy="102" r="88" fill="url(#editRimGlow)" />
                      <rect x="44" y="40" width="124" height="124" rx="32" fill="#111111" stroke="url(#editTileSheen)" strokeWidth="1.5" />
                      <rect x="48" y="44" width="116" height="116" rx="29" fill="url(#editTileSheen)" opacity="0.25" />
                      <g transform="translate(71, 67) scale(0.35)">
                        <path d={PETAL_LOGO_PATH} fill="url(#editPrism1)" fillRule="evenodd" />
                      </g>
                      <rect x="194" y="28" width="154" height="162" rx="12" fill="#18181b" stroke="#27272a" />
                      <text x="208" y="47" fontSize="10" fontWeight="600" fill="#fafafa">Lighting &amp; Studio</text>
                      <rect x="208" y="55" width="38" height="16" rx="5" fill="#27272a" stroke="#52525b" />
                      <text x="227" y="66" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#fafafa">Auto</text>
                      <rect x="250" y="55" width="40" height="16" rx="5" fill="#111111" stroke="#27272a" />
                      <text x="270" y="66" textAnchor="middle" fontSize="7.5" fill="#a1a1aa">Warm</text>
                      <rect x="294" y="55" width="40" height="16" rx="5" fill="#111111" stroke="#27272a" />
                      <text x="314" y="66" textAnchor="middle" fontSize="7.5" fill="#a1a1aa">Neon</text>
                      <rect x="208" y="80" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="208" y="80" width="48" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                      <rect x="255" y="84" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                      <text x="215" y="94" fontSize="8" fill="#e4e4e7">Reflection Angle</text>
                      <text x="328" y="94" textAnchor="end" fontSize="8" fill="#a1a1aa">45°</text>
                      <rect x="208" y="109" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="208" y="109" width="56" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                      <rect x="263" y="113" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                      <text x="215" y="123" fontSize="8" fill="#e4e4e7">Bloom &amp; Glow</text>
                      <text x="328" y="123" textAnchor="end" fontSize="8" fill="#a1a1aa">0.42</text>
                      <rect x="208" y="138" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="208" y="138" width="88" height="22" rx="6" fill="#ffffff" fillOpacity="0.1" />
                      <rect x="295" y="142" width="1.5" height="14" rx="0.75" fill="#ffffff" fillOpacity="0.32" />
                      <text x="215" y="152" fontSize="8" fill="#e4e4e7">Light Strength</text>
                      <text x="328" y="152" textAnchor="end" fontSize="8" fill="#a1a1aa">0.75</text>
                      <text x="208" y="177" fontSize="8" fill="#71717a">Studio Rim · Specular Glow</text>
                    </svg>
                  )}
                  {activeEditStep === 2 && (
                    <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="editPrism2" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="35%" stopColor="#c084fc" />
                          <stop offset="68%" stopColor="#f472b6" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                        <pattern id="checkerBg" width="16" height="16" patternUnits="userSpaceOnUse">
                          <rect width="8" height="8" fill="#18181b" />
                          <rect x="8" width="8" height="8" fill="#27272a" />
                          <rect y="8" width="8" height="8" fill="#27272a" />
                          <rect x="8" y="8" width="8" height="8" fill="#18181b" />
                        </pattern>
                      </defs>
                      <rect x="34" y="32" width="144" height="144" rx="14" fill="url(#checkerBg)" stroke="#3f3f46" />
                      <rect x="48" y="46" width="116" height="116" rx="30" fill="#111111" stroke="#3f3f46" strokeWidth="1.5" />
                      <g transform="translate(71, 69) scale(0.35)">
                        <path d={PETAL_LOGO_PATH} fill="url(#editPrism2)" fillRule="evenodd" />
                      </g>
                      <rect x="194" y="48" width="154" height="112" rx="12" fill="#18181b" stroke="#27272a" />
                      <text x="208" y="68" fontSize="10" fontWeight="600" fill="#fafafa">Background</text>
                      <rect x="208" y="80" width="126" height="22" rx="6" fill="#111111" stroke="#27272a" />
                      <rect x="272" y="82" width="60" height="18" rx="4.5" fill="#27272a" />
                      <text x="240" y="94" textAnchor="middle" fontSize="8.5" fill="#71717a">Color</text>
                      <text x="302" y="94" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#fafafa">Transparent</text>
                      <text x="208" y="124" fontSize="8.5" fill="#71717a">Solid or Transparent PNG</text>
                    </svg>
                  )}
                  {activeEditStep >= 3 && (
                    <svg viewBox="0 0 380 220" className="uc-howto-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="editPrism3" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#60a5fa" />
                          <stop offset="35%" stopColor="#c084fc" />
                          <stop offset="68%" stopColor="#f472b6" />
                          <stop offset="100%" stopColor="#fde047" />
                        </linearGradient>
                      </defs>
                      <rect x="132" y="26" width="116" height="116" rx="16" fill="#09090b" stroke="#52525b" strokeWidth="1.5" />
                      <rect x="148" y="42" width="84" height="84" rx="22" fill="#111111" stroke="#3f3f46" />
                      <g transform="translate(166, 60) scale(0.24)">
                        <path d={PETAL_LOGO_PATH} fill="url(#editPrism3)" fillRule="evenodd" />
                      </g>
                      <rect x="114" y="164" width="152" height="28" rx="9" fill="#18181b" stroke="#27272a" />
                      <rect x="122" y="170" width="32" height="16" rx="5" fill="#27272a" />
                      <text x="138" y="181" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#fafafa">1:1</text>
                      <text x="171" y="181" textAnchor="middle" fontSize="8.5" fill="#71717a">4:3</text>
                      <text x="203" y="181" textAnchor="middle" fontSize="8.5" fill="#71717a">16:9</text>
                      <text x="237" y="181" textAnchor="middle" fontSize="8.5" fill="#71717a">9:16</text>
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* App Icon Specific: Sizes & Export Tips + Good 3D App Icon */}
      {isAppIcon && (
        <>
          <section className="effect-section">
            <h2>App icon sizes and export tips</h2>
            <div className="uc-table-wrap">
              <table className="uc-table">
                <thead>
                  <tr>
                    <th>Where you use it</th>
                    <th>Size</th>
                    <th>Background and corners</th>
                  </tr>
                </thead>
                <tbody>
                  {APP_ICON_SIZES.map((row) => (
                    <tr key={row.where}>
                      <td><strong>{row.where}</strong></td>
                      <td className="tabular">{row.size}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="uc-tips-list">
              <li>
                <CheckCircle2 size={15} />
                <span>Keep the main shape near the center so the mask does not cut it.</span>
              </li>
              <li>
                <CheckCircle2 size={15} />
                <span>Check the icon at small sizes. Thin lines and small text disappear.</span>
              </li>
              <li>
                <CheckCircle2 size={15} />
                <span>Use strong contrast between the glyph and the background.</span>
              </li>
            </ul>
          </section>

          <section className="effect-section">
            <div className="uc-good-icon-card">
              <div className="uc-good-icon-copy">
                <h2>What makes a good 3D app icon?</h2>
                <div className="effect-editorial-copy">
                  <p>
                    A good 3D app icon reads at a glance. Use one main shape, a few colors and
                    moderate edge rounding. Depth and glow should support the symbol, not hide it.
                    Compare your icon with other apps in your category before you publish it.
                  </p>
                </div>
                <ul className="uc-tips-list">
                  <li>
                    <CheckCircle2 size={15} />
                    <span>One clear focal shape with strong silhouette contrast.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={15} />
                    <span>Moderate bevels and subtle rim light so details stay crisp.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={15} />
                    <span>Tested side-by-side against other icons in your category.</span>
                  </li>
                </ul>
              </div>

              <div className="uc-good-icon-stage" aria-hidden="true">
                <svg
                  viewBox="0 0 360 240"
                  className="uc-good-icon-svg"
                  role="img"
                  aria-label="Clean 3D app icon with balanced depth compared in a minimal app dock"
                >
                  <defs>
                    <linearGradient id="goodTileGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e222b" />
                      <stop offset="100%" stopColor="#0d1017" />
                    </linearGradient>
                    <linearGradient id="goodRimGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#e879f9" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="goodGlyphGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="35%" stopColor="#a855f7" />
                      <stop offset="70%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                    <linearGradient id="goodSideGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3b0764" />
                      <stop offset="50%" stopColor="#831843" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                    <filter id="goodTileShadow" x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#09090b" floodOpacity="0.22" />
                    </filter>
                  </defs>

                  {/* Hero 3D App Icon Tile */}
                  <g filter="url(#goodTileShadow)">
                    <rect
                      x="122"
                      y="24"
                      width="116"
                      height="116"
                      rx="28"
                      fill="url(#goodTileGrad)"
                      stroke="url(#goodRimGrad)"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Subtle safe-zone guide */}
                  <rect
                    x="136"
                    y="38"
                    width="88"
                    height="88"
                    rx="18"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {/* Extruded 3D Luster3D Petal Icon */}
                  {[4, 3, 2, 1].map((offset) => (
                    <g
                      key={offset}
                      transform={`translate(${180 + offset} ${82 + offset * 0.5}) scale(0.33) translate(-100 -100)`}
                    >
                      <path d={PETAL_LOGO_PATH} fill="url(#goodSideGrad)" fillRule="evenodd" />
                    </g>
                  ))}
                  <g transform="translate(180 82) scale(0.33) translate(-100 -100)">
                    <path
                      d={PETAL_LOGO_PATH}
                      fill="url(#goodGlyphGrad)"
                      fillRule="evenodd"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Minimal Category Dock Preview */}
                  <rect
                    x="56"
                    y="162"
                    width="248"
                    height="56"
                    rx="16"
                    fill="var(--surface)"
                    stroke="var(--border)"
                  />

                  {/* Peer 1 */}
                  <rect x="76" y="172" width="36" height="36" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" />
                  <circle cx="94" cy="190" r="8" fill="var(--border-active)" />

                  {/* Highlighted Luster3D App Icon */}
                  <rect x="130" y="170" width="40" height="40" rx="10" fill="url(#goodTileGrad)" stroke="url(#goodRimGrad)" strokeWidth="1.5" />
                  <g transform="translate(150 190) scale(0.115) translate(-100 -100)">
                    <path d={PETAL_LOGO_PATH} fill="url(#goodGlyphGrad)" fillRule="evenodd" />
                  </g>

                  {/* Peer 2 */}
                  <rect x="188" y="172" width="36" height="36" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" />
                  <rect x="198" y="182" width="16" height="16" rx="4" fill="var(--border-active)" />

                  {/* Peer 3 */}
                  <rect x="242" y="172" width="36" height="36" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" />
                  <polygon points="260,181 269,197 251,197" fill="var(--border-active)" />
                </svg>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Use Cases */}
      <section className="effect-section">
        <h2>{isSpinningLogo ? 'Where to use a spinning logo' : 'Where Creators Use It'}</h2>
        <div className={isSpinningLogo ? 'uc-4col-grid' : 'effect-specs-grid'}>
          {useCases.map(({ Icon, title, body }) => (
            <div key={title} className="effect-info-card">
              <span className="uc-card-icon">
                <Icon size={16} />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="effect-section">
        <h2>Frequently asked questions</h2>
        <div className="effect-faq-list">
          {page.faqs.map((item, idx) => {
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

      {/* Related tools */}
      <section className="effect-section">
        <h2>{isSpinningLogo ? 'Related 3D tools' : 'Related tools'}</h2>
        <div className="effect-links-grid">
          <a
            href={`${basePath}/`}
            className="effect-link-card"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
          >
            <strong>Luster3D Home</strong>
            <span>Free 3D Icon Maker Online</span>
          </a>
          {siblingPages.map((sib) => (
            <a
              key={sib.slug}
              href={`${basePath}/${sib.slug}/`}
              className="effect-link-card"
              onClick={(e) => {
                e.preventDefault();
                onSelectUseCase(sib);
              }}
            >
              <strong>{sib.navLabel}</strong>
              <span>{sib.keyword}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
    {footer}
    </>
  );
};
