import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, label, [role="button"], [role="menuitem"], .asymmetric-plate, .glossary-term';

/**
 * Moonlit Firefly & Lunar Reticle Cursor
 * - Desktop fine-pointer only (@media (hover: hover) and (pointer: fine))
 * - Core: 6px luminous pale silver-blue pinpoint (#DCEBFF) centered strictly at (clientX, clientY)
 * - Outer Halo: slightly damped trailing 28px hairline ring expanding to 44px on hover
 * - Cold moonlit ambient radial glow pool (very low opacity)
 */
export default function NilavilakkuCursorGlow({
  isStoryOpen = false,
  storyMistTheme = false,
}) {
  const glowRef = useRef(null);
  const coreRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const active = fineHover.matches && !reduced.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('has-nilavilakku-cursor', active);
    };

    update();
    fineHover.addEventListener?.('change', update);
    reduced.addEventListener?.('change', update);

    return () => {
      document.documentElement.classList.remove('has-nilavilakku-cursor');
      fineHover.removeEventListener?.('change', update);
      reduced.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const glowEl = glowRef.current;
    const coreEl = coreRef.current;
    const ringEl = ringRef.current;
    if (!coreEl || !ringEl) return undefined;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let ringX = targetX;
    let ringY = targetY;
    let glowX = targetX;
    let glowY = targetY;
    let hasPointerMoved = false;

    const placeCoreInstant = (x, y) => {
      // 6px pinpoint centered exactly on (x, y)
      coreEl.style.transform = `translate3d(${(x - 3).toFixed(1)}px, ${(y - 3).toFixed(1)}px, 0)`;
    };

    const setInteractiveState = (target) => {
      const isHoveringTarget =
        target && typeof target.closest === 'function' && Boolean(target.closest(INTERACTIVE_SELECTOR));
      coreEl.classList.toggle('is-interactive', isHoveringTarget);
      ringEl.classList.toggle('is-interactive', isHoveringTarget);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasPointerMoved) {
        ringX = targetX;
        ringY = targetY;
      }
      hasPointerMoved = true;
      coreEl.classList.add('is-visible');
      ringEl.classList.add('is-visible');
      placeCoreInstant(e.clientX, e.clientY);
      setInteractiveState(e.target);
    };

    const onPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      coreEl.classList.add('is-pressed');
      ringEl.classList.add('is-pressed');
    };

    const onPointerUp = () => {
      coreEl.classList.remove('is-pressed');
      ringEl.classList.remove('is-pressed');
    };

    const onLeave = () => {
      coreEl.classList.remove('is-visible', 'is-pressed');
      ringEl.classList.remove('is-visible', 'is-pressed');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    let rafId = null;
    const tick = (now) => {
      // Slightly damped trailing lunar ring
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ringEl.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (glowEl) {
        glowX += (targetX - glowX) * 0.095;
        glowY += (targetY - glowY) * 0.095;

        const breath = 1 + Math.sin(now * 0.0028) * 0.04;
        const baseFade = hasPointerMoved ? 1 : 0.4;
        const storyScale = isStoryOpen ? (storyMistTheme ? 0 : 0.45) : 1;
        const alphaCore = (0.068 * breath * baseFade * storyScale).toFixed(4);
        const alphaMid = (0.024 * breath * baseFade * storyScale).toFixed(4);
        const radius = Math.round(280 * (0.98 + breath * 0.02));

        glowEl.style.background = `radial-gradient(${radius}px circle at ${glowX.toFixed(
          1
        )}px ${glowY.toFixed(
          1
        )}px, rgba(188, 214, 245, ${alphaCore}) 0%, rgba(132, 166, 204, ${alphaMid}) 46%, transparent 100%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, isStoryOpen, storyMistTheme]);

  if (!enabled) return null;

  return (
    <>
      {!(isStoryOpen && storyMistTheme) && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="lunar-cursor-glow"
          style={{ zIndex: isStoryOpen ? 93 : 8 }}
        />
      )}

      <div
        ref={ringRef}
        aria-hidden="true"
        className={`lunar-ring-cursor ${isStoryOpen && storyMistTheme ? 'is-mist-theme' : ''}`}
      />
      <div
        ref={coreRef}
        aria-hidden="true"
        className={`lunar-firefly-core ${isStoryOpen && storyMistTheme ? 'is-mist-theme' : ''}`}
      />
    </>
  );
}
