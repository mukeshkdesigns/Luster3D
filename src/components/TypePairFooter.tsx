import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EffectSeoPage, EFFECT_SEO_PAGES } from '../engine/effectsSeo';

interface TypePairFooterProps {
  theme: 'light' | 'dark';
  basePath: string;
  assetUrl: (file: string) => string;
  onNavigateStudio: () => void;
  onNavigateIcons: () => void;
  onSelectEffect: (eff: EffectSeoPage) => void;
}

interface FooterLink {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

interface FooterCol {
  id: string;
  title: string;
  footerTitle: string;
  footerSub: string;
  hubHref?: string;
  onHubClick?: () => void;
  links: FooterLink[];
}

export const TypePairFooter: React.FC<TypePairFooterProps> = ({
  theme,
  basePath,
  assetUrl,
  onNavigateStudio,
  onNavigateIcons,
  onSelectEffect,
}) => {
  const columns: FooterCol[] = [
    {
      id: 'studio',
      title: 'Studio',
      footerTitle: 'Launch',
      footerSub: '3D Icon Editor',
      onHubClick: onNavigateStudio,
      links: [
        { label: '3D Icon Studio', onClick: onNavigateStudio },
        { label: 'Icons Directory', href: `${basePath}/icons`, onClick: onNavigateIcons },
        {
          label: 'Liquid Glass',
          href: `${basePath}/effect/svg-to-3d-liquid-glass`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[0]),
        },
        {
          label: 'Liquid Chrome',
          href: `${basePath}/effect/png-to-3d-liquid-chrome`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[9]),
        },
      ],
    },
    {
      id: 'effects',
      title: '3D Effects',
      footerTitle: 'Explore',
      footerSub: '15 effect pages',
      onHubClick: () => onSelectEffect(EFFECT_SEO_PAGES[0]),
      links: [
        {
          label: '3D Prism Glass',
          href: `${basePath}/effect/svg-to-3d-prism-glass`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[1]),
        },
        {
          label: '3D Frosted Rainbow',
          href: `${basePath}/effect/png-to-3d-frosted-rainbow`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[2]),
        },
        {
          label: '3D Dark Neon Rim',
          href: `${basePath}/effect/svg-to-3d-neon-rim`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[3]),
        },
        {
          label: '3D Soft Clay',
          href: `${basePath}/effect/svg-to-3d-soft-clay`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[8]),
        },
      ],
    },
    {
      id: 'formats',
      title: 'Converters',
      footerTitle: 'Convert',
      footerSub: 'SVG & PNG to 3D',
      onHubClick: () => onSelectEffect(EFFECT_SEO_PAGES[7]),
      links: [
        {
          label: '3D Purple Aura',
          href: `${basePath}/effect/svg-to-3d-purple-aura`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[4]),
        },
        {
          label: '3D Glossy Jelly',
          href: `${basePath}/effect/png-to-3d-glossy-jelly`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[7]),
        },
        {
          label: '3D Solar Gold',
          href: `${basePath}/effect/svg-to-3d-solar-gold`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[12]),
        },
        {
          label: '3D Brushed Copper',
          href: `${basePath}/effect/png-to-3d-copper`,
          onClick: () => onSelectEffect(EFFECT_SEO_PAGES[13]),
        },
      ],
    },
    {
      id: 'ecosystem',
      title: 'My World',
      footerTitle: 'Visit',
      footerSub: 'mukeshkdesigns.com',
      hubHref: 'https://mukeshkdesigns.com',
      links: [
        { label: 'Portfolio', href: 'https://mukeshkdesigns.com', external: true },
        { label: 'TypePair Fonts', href: 'https://mukeshkdesigns.com/typepair/', external: true },
        { label: 'Blogs', href: 'https://mukeshkdesigns.com/blogs', external: true },
        { label: 'Tools', href: 'https://mukeshkdesigns.com/tools', external: true },
      ],
    },
  ];

  return (
    <footer className="tp-footer-wrapper">
      <div className="tp-footer-card">
        <div className="tp-footer-brand-bar">
          <div className="tp-footer-brand-left">
            <img
              src={
                theme === 'dark'
                  ? assetUrl('luster3d-logo.webp')
                  : assetUrl('luster3d-logo-dark.webp')
              }
              alt="Luster3D"
              className="brand-logo"
            />
            <p className="tp-footer-desc">
              Convert any flat SVG, PNG, or brand logo into 3D icons, looping animations, and GLB
              models right in your browser.
            </p>
          </div>
          <button
            type="button"
            className="effect-cta-primary"
            onClick={onNavigateStudio}
          >
            <span>Open 3D Studio</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="tp-footer-nav-grid">
          {columns.map((col) => (
            <div key={col.id} className="tp-footer-nav-cell">
              <div className="tp-footer-card-inner">
                <div className="tp-footer-card-top">
                  <h3 className="tp-footer-card-title">{col.title}</h3>
                  <ul className="tp-footer-links">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        {'external' in item && item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="tp-footer-link"
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight size={12} />
                          </a>
                        ) : 'href' in item && item.href ? (
                          <a
                            href={item.href}
                            className="tp-footer-link"
                            onClick={(e) => {
                              e.preventDefault();
                              item.onClick?.();
                            }}
                          >
                            <span>{item.label}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="tp-footer-link"
                            onClick={item.onClick}
                          >
                            <span>{item.label}</span>
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {'hubHref' in col && col.hubHref ? (
                  <a
                    href={col.hubHref}
                    target="_blank"
                    rel="noreferrer"
                    className="tp-footer-hub"
                  >
                    <div>
                      <strong>{col.footerTitle}</strong>
                      <span>{col.footerSub}</span>
                    </div>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="tp-footer-hub"
                    onClick={col.onHubClick}
                  >
                    <div>
                      <strong>{col.footerTitle}</strong>
                      <span>{col.footerSub}</span>
                    </div>
                    <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="tp-footer-bottom">
          <span>© {new Date().getFullYear()} Luster3D · Free 3D Icon &amp; Logo Studio</span>
          <span>100% Browser-Based WebGL</span>
        </div>
      </div>
    </footer>
  );
};
