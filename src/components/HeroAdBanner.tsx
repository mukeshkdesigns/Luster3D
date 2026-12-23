import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[] & { loaded?: boolean };
  }
}

/**
 * Renders the Luster3D Google AdSense banner inside the TypePair-style hero ad slot.
 * Waits for adsbygoogle.js + non-zero layout width, locks height to 728x90 (320x50 mobile),
 * and collapses cleanly if AdSense marks the slot unfilled.
 */
export const HeroAdBanner: React.FC = () => {
  const insRef = useRef<HTMLModElement | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV || collapsed) return;

    let timerId: number | undefined;
    let attempts = 0;

    const tryPush = () => {
      const el = insRef.current;
      if (!el || !el.isConnected || el.getAttribute('data-adsbygoogle-status')) return;
      if (el.offsetWidth === 0 && attempts < 20) {
        attempts += 1;
        timerId = window.setTimeout(tryPush, 200);
        return;
      }
      if (el.offsetWidth === 0) return;

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense blocked or unavailable
      }
    };

    const schedulePush = () => {
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(tryPush, 80);
    };

    const scriptEl = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    );

    if (window.adsbygoogle?.loaded) {
      schedulePush();
    } else if (scriptEl) {
      scriptEl.addEventListener('load', schedulePush, { once: true });
      // Fallback in case load already fired before listener attached
      timerId = window.setTimeout(tryPush, 400);
    } else {
      schedulePush();
    }

    const el = insRef.current;
    let observer: MutationObserver | undefined;
    if (el && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        if (el.getAttribute('data-ad-status') === 'unfilled') {
          setCollapsed(true);
        }
      });
      observer.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] });
    }

    return () => {
      if (timerId) window.clearTimeout(timerId);
      scriptEl?.removeEventListener('load', schedulePush);
      observer?.disconnect();
    };
  }, [collapsed]);

  if (collapsed) return null;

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
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'inline-block', width: '728px', height: '90px' }}
          data-ad-client="ca-pub-5727264568055843"
          data-ad-slot="2851007420"
          data-ad-format="horizontal"
          data-full-width-responsive="false"
        />
      </div>
    </div>
  );
};
