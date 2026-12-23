import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Renders the Luster3D Google AdSense banner inside the TypePair-style hero ad slot.
 * Uses fixed 728x90 desktop (320x50 mobile) sizing so AdSense never inflates hero height.
 */
export const HeroAdBanner: React.FC = () => {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (import.meta.env.DEV || pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked or unavailable
    }
  }, []);

  if (import.meta.env.DEV) {
    return (
      <div className="cw-hero-ad-slot" aria-label="Advertisement">
        <div className="cw-hero-ad-dev-box">
          <span className="cw-hero-ad-title">Ad Space · 728×90 Leaderboard</span>
          <span className="cw-hero-ad-sub">
            Luster3D Banner (ca-pub-5727264568055843 · slot 2851007420)
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="cw-hero-ad-slot" aria-label="Advertisement">
      <div className="cw-hero-banner-ad">
        <ins
          className="adsbygoogle"
          style={{ display: 'inline-block', width: '728px', height: '90px' }}
          data-ad-client="ca-pub-5727264568055843"
          data-ad-slot="2851007420"
        />
      </div>
    </div>
  );
};
