import React from 'react';
import { ArrowRight, Sparkles, Layers, Box, Download } from 'lucide-react';
import { EFFECT_SEO_PAGES, EffectSeoPage } from '../engine/effectsSeo';
import { SAMPLE_ICONS, SampleIcon } from '../engine/sampleIcons';
import { getPresetById } from '../engine/presets';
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
    title: '4K PNG & GLB',
    desc: 'Export transparent PNG, 60fps WebM & 3D mesh.',
    Icon: Download,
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
  const featuredEffects = EFFECT_SEO_PAGES.slice(0, 6);
  const featuredIcons = SAMPLE_ICONS.slice(0, 8);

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
              Neon, and Soft Clay assets—with 4K transparent PNG, WebM, and GLB export.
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

      {/* Trending 3D Effects Bento Grid */}
      <div className="tp-home-body">
        <section className="effect-section">
          <div className="tp-section-head">
            <h2>Trending 3D Effect Converters</h2>
            <button
              type="button"
              className="tp-text-link"
              onClick={() => onSelectEffect(EFFECT_SEO_PAGES[0])}
            >
              <span>All 15 effects</span>
              <ArrowRight size={14} />
            </button>
          </div>
          <div className="tp-bento-grid tp-bento-bordered" data-cols={3}>
            {featuredEffects.map((item) => (
              <a
                key={item.slug}
                href={`${basePath}/effect/${item.slug}`}
                className="tp-bento-cell"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectEffect(item);
                }}
              >
                <span className="tp-cell-badge">Effect</span>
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

        {footer}
      </div>
    </div>
  );
};
