import React, { useCallback, useEffect, useRef, useState } from 'react';

const BASE_PREFIX = (import.meta.env.BASE_URL || './').replace(/\/?$/, '/');
const VIDEO_SRC = `${BASE_PREFIX}video/kerala-night.mp4`;
const CROSSFADE_MS = 1800;

/**
 * Photorealistic Night Two-Deck Crossfade Video Background
 * - Active & visible across Entrance Screen, Hero, Myth Overviews, and Story Reader
 * - Smooth 3-stage progressive blur (transition: filter 0.8s ease):
 *     1. 'sharp' (Entrance & Hero): blur(0px) brightness(0.75) contrast(1.1)
 *     2. 'overview' (Myth Overview pages): blur(7px) brightness(0.58) contrast(1.08)
 *     3. 'reader' (Story Reader): blur(26px) brightness(0.38) contrast(1.05)
 * - Dual-deck seamless crossfade: triggers 2.0s before active video ends and
 *   fades incoming deck from opacity 0 -> 1 over 1.8s on top of outgoing deck
 */
export default function NightVideoBackground({
  videoStage = 'sharp',
  cursorPlaneRef = null,
}) {
  const wrapRef = useRef(null);
  const deckARef = useRef(null);
  const deckBRef = useRef(null);
  const activeKeyRef = useRef('A');
  const isCrossfadingRef = useRef(false);
  const crossfadeTimerRef = useRef(null);
  const crossfadeRafRef = useRef(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const getDecks = useCallback(() => {
    const isA = activeKeyRef.current === 'A';
    return {
      activeKey: activeKeyRef.current,
      nextKey: isA ? 'B' : 'A',
      activeEl: isA ? deckARef.current : deckBRef.current,
      standbyEl: isA ? deckBRef.current : deckARef.current,
    };
  }, []);

  const triggerCrossfade = useCallback(() => {
    if (isCrossfadingRef.current || videoFailed) return;
    const { nextKey, activeEl, standbyEl } = getDecks();
    if (!activeEl || !standbyEl) return;

    isCrossfadingRef.current = true;
    if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);
    if (crossfadeRafRef.current) cancelAnimationFrame(crossfadeRafRef.current);

    activeEl.style.transition = 'none';
    activeEl.style.zIndex = '1';
    activeEl.style.opacity = '1';

    standbyEl.style.transition = 'none';
    standbyEl.style.zIndex = '2';
    standbyEl.style.opacity = '0';

    try {
      standbyEl.currentTime = 0;
    } catch {
      // ignore if metadata not yet seekable
    }

    standbyEl.play().catch(() => {
      // ignore play interruption
    });

    crossfadeRafRef.current = requestAnimationFrame(() => {
      crossfadeRafRef.current = requestAnimationFrame(() => {
        standbyEl.style.transition = `opacity ${CROSSFADE_MS}ms ease-in-out`;
        standbyEl.style.opacity = '1';
      });
    });

    crossfadeTimerRef.current = setTimeout(() => {
      activeKeyRef.current = nextKey;
      isCrossfadingRef.current = false;

      try {
        activeEl.pause();
        activeEl.currentTime = 0;
      } catch {
        // ignore
      }
      activeEl.style.transition = 'none';
      activeEl.style.opacity = '0';
      activeEl.style.zIndex = '1';

      standbyEl.style.transition = 'none';
      standbyEl.style.zIndex = '2';
      standbyEl.style.opacity = '1';
    }, CROSSFADE_MS + 80);
  }, [getDecks, videoFailed]);

  // Monitor active deck playback position to trigger seamless 2.0s-lead crossfade
  useEffect(() => {
    if (videoFailed || !videoReady) return undefined;

    const timer = setInterval(() => {
      if (isCrossfadingRef.current) return;
      const { activeEl } = getDecks();
      if (!activeEl || activeEl.paused) return;
      const dur = activeEl.duration;
      const cur = activeEl.currentTime;
      if (Number.isFinite(dur) && dur > 0) {
        const lead = dur >= 3.6 ? 2.0 : Math.max(0.35, dur * 0.45);
        if (cur >= dur - lead) {
          triggerCrossfade();
        }
      }
    }, 100);

    return () => clearInterval(timer);
  }, [videoFailed, videoReady, getDecks, triggerCrossfade]);

  useEffect(() => () => {
    if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);
    if (crossfadeRafRef.current) cancelAnimationFrame(crossfadeRafRef.current);
  }, []);

  // Smooth damped mouse parallax (scale(1.06) + translate3d)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.transform = 'translate3d(0px, 0px, 0) scale(1.06)';
      return undefined;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const onPointerMove = (e) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = () => {
      const srcX = cursorPlaneRef ? cursorPlaneRef.current.x : targetX;
      const srcY = cursorPlaneRef ? cursorPlaneRef.current.y : targetY;

      currentX += (srcX - currentX) * 0.065;
      currentY += (srcY - currentY) * 0.065;

      const tx = (-currentX * 16).toFixed(2);
      const ty = (-currentY * 11).toFixed(2);
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.06)`;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [cursorPlaneRef]);

  const handleDeckReady = (deckKey) => {
    setVideoReady(true);
    if (deckKey === activeKeyRef.current) {
      const el = deckKey === 'A' ? deckARef.current : deckBRef.current;
      if (el) {
        el.style.zIndex = '2';
        el.style.opacity = '1';
        el.play().catch(() => {});
      }
    }
  };

  return (
    <div className="night-video-bg" data-video-stage={videoStage} aria-hidden="true">
      {(!videoReady || videoFailed) && <div className="night-monsoon-gradient" />}

      {!videoFailed && (
        <div
          ref={wrapRef}
          className={`night-video-parallax stage-${videoStage} ${videoReady ? 'is-ready' : ''}`}
        >
          <video
            ref={deckARef}
            className="night-video-element"
            src={VIDEO_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            style={{ zIndex: 2, opacity: 1 }}
            onCanPlay={() => handleDeckReady('A')}
            onLoadedData={() => handleDeckReady('A')}
            onEnded={() => {
              if (activeKeyRef.current === 'A' && !isCrossfadingRef.current) {
                triggerCrossfade();
              }
            }}
            onError={() => setVideoFailed(true)}
          />
          <video
            ref={deckBRef}
            className="night-video-element"
            src={VIDEO_SRC}
            muted
            playsInline
            preload="auto"
            style={{ zIndex: 1, opacity: 0 }}
            onCanPlay={() => handleDeckReady('B')}
            onEnded={() => {
              if (activeKeyRef.current === 'B' && !isCrossfadingRef.current) {
                triggerCrossfade();
              }
            }}
            onError={() => setVideoFailed(true)}
          />
        </div>
      )}

      <div className={`night-video-vignette stage-${videoStage}`} />
    </div>
  );
}
