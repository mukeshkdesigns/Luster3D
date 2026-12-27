import React, { useState } from 'react';
import {
  ChevronDown,
  Sparkles,
  Upload,
  Sliders,
  Download,
  Smartphone,
  Layers,
  Box,
  Film,
  Globe,
  CheckCircle2,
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
  if (slug === 'app-icon') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="uc-illustration-svg"
        role="img"
        aria-label="Illustration showing a flat 2D logo converted into a beveled 3D squircle app icon"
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
        <text x="62" y="168" textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.6">2D SVG / PNG</text>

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

const USE_CASES_BY_SLUG: Record<
  UseCasePageData['slug'],
  { Icon: LucideIcon; title: string; body: string }[]
> = {
  'app-icon': [
    {
      Icon: Smartphone,
      title: 'iOS, macOS & Web App Icons',
      body: 'Customize squircle corner roundness, tile color, and glossy/matte/glass finishes to match modern platform icon grids.',
    },
    {
      Icon: Layers,
      title: 'SaaS Feature Cards & Hero Grids',
      body: 'Export 512px and 1024px transparent PNGs with no watermark to drop straight into Figma, Framer, or landing pages.',
    },
    {
      Icon: Box,
      title: 'Interactive 3D Web Badges',
      body: 'Download your finished tile and raised logo as a single .glb mesh for Three.js, React Three Fiber, or product showcases.',
    },
  ],
  'spinning-logo': [
    {
      Icon: Film,
      title: 'Social Reels & Launch Teasers',
      body: 'Render smooth 3s to 8s WebM loops in 720p 30fps (or 1080p 60fps in Pro) without opening timeline editors.',
    },
    {
      Icon: Globe,
      title: 'Website Loaders & Hero Marks',
      body: 'Pair Spin or Orbit motion with Liquid Chrome, Gold, or Glass materials to add subtle 3D movement to your header.',
    },
    {
      Icon: Layers,
      title: 'Pitch Decks & Product Demos',
      body: 'Switch between transparent PNG stills and animated WebM loops from the same studio scene in seconds.',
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

export const UseCaseSections: React.FC<UseCaseSectionsProps> = ({
  page,
  basePath,
  onNavigateHome,
  onSelectUseCase,
  footer,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const siblingPages = USE_CASE_PAGES.filter((p) => p.slug !== page.slug);
  const stepIcons = [Upload, Sliders, Download];
  const useCases = USE_CASES_BY_SLUG[page.slug];

  return (
    <div className="tp-home-body home2-content">
      {/* Primary H1 & Overview + SVG Illustration */}
      <section className="effect-section home2-intro">
        <div className="uc-overview-grid">
          <div className="uc-overview-copy">
            <span className="effect-kicker">
              <Sparkles size={12} />
              <span>{page.keyword}</span>
            </span>
            <h1 className="home2-h1">{page.h1}</h1>
            <div className="effect-editorial-copy">
              <p>{page.heroSubtitle}</p>
              {page.overviewParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="uc-visual-card">
            {renderWorkflowIllustration(page.slug)}
          </div>
        </div>
      </section>

      {/* 3-Step How-To with Icons */}
      <section className="effect-section">
        <h2>How It Works in 3 Steps</h2>
        <div className="effect-steps-grid">
          {page.steps.map((step, i) => {
            const StepIcon = stepIcons[i] ?? Sparkles;
            return (
              <div key={step.title} className="effect-info-card">
                <div className="uc-card-head">
                  <span className="uc-card-icon">
                    <StepIcon size={15} />
                  </span>
                  <span className="effect-step-num">STEP 0{i + 1}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Use Cases & Capabilities */}
      <section className="effect-section">
        <h2>Where Creators Use It</h2>
        <div className="effect-specs-grid">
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

      {/* FAQ */}
      <section className="effect-section">
        <h2>Frequently Asked Questions</h2>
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

      {/* Cross-links */}
      <section className="effect-section">
        <h2>Related 3D Tools</h2>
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

      {footer}
    </div>
  );
};
