import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FOLKLORE_GLOSSARY } from '../data/i18n';

const GlossaryContext = createContext(null);

// Ordered longest-first inside alternation so compound terms like "Sarpa Kavus" match as a whole
const EN_REGEX_PART =
  '\\b(?:Sarpa\\s+Kavus?|Kavus?|Tharavadus?|Taravadus?|Yakshinis?|Yakshis?|Odiyans?|Nilavilakku|Padippura|Ambalakkulam|Theyyams?)\\b';

const ML_REGEX_PART =
  '(?:സർപ്പക്കാവ[\\u0D00-\\u0D7F]*|തെയ്യക്കാവ[\\u0D00-\\u0D7F]*|(?:കാവു|കാവി|കാവ്(?![\\u0D2F]))[\\u0D00-\\u0D7F]*|തറവാട്ട[\\u0D00-\\u0D7F]*|തറവാട[\\u0D00-\\u0D7F]*|ദുരന്തയക്ഷി[\\u0D00-\\u0D7F]*|യക്ഷി[\\u0D00-\\u0D7F]*|ഒടിയ[\\u0D00-\\u0D7F]*|നിലവിളക്ക[\\u0D00-\\u0D7F]*|പടിപ്പുര[\\u0D00-\\u0D7F]*|അമ്പലക്കുള[\\u0D00-\\u0D7F]*|തെയ്യ[\\u0D00-\\u0D7F]*)';

const COMBINED_PATTERN = new RegExp(`(${EN_REGEX_PART}|${ML_REGEX_PART})`, 'gi');

function resolveGlossaryKey(token) {
  const lower = token.toLowerCase();
  if (lower.includes('kavu') || token.includes('കാവ')) return 'kavu';
  if (lower.includes('tharavadu') || lower.includes('taravadu') || token.includes('തറവാ')) return 'tharavadu';
  if (lower.includes('yakshi') || token.includes('യക്ഷി')) return 'yakshi';
  if (lower.includes('odiyan') || token.includes('ഒടിയ')) return 'odiyan';
  if (lower.includes('nilavilakku') || token.includes('നിലവിളക്ക')) return 'nilavilakku';
  if (lower.includes('padippura') || token.includes('പടിപ്പുര')) return 'padippura';
  if (lower.includes('ambalakkulam') || token.includes('അമ്പലക്കുള')) return 'ambalakkulam';
  if (lower.includes('theyyam') || token.includes('തെയ്യ')) return 'theyyam';
  return null;
}

export function GlossaryProvider({ lang = 'en', mistMode = false, children }) {
  const [tooltip, setTooltip] = useState(null); // { key, rect, pinned }
  const hideTimerRef = useRef(null);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const showTerm = useCallback(
    (key, targetEl, pinned = false) => {
      clearHideTimer();
      if (!targetEl || !FOLKLORE_GLOSSARY[key]) return;
      const rect = targetEl.getBoundingClientRect();
      setTooltip((prev) => ({
        key,
        rect: {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
          width: rect.width,
        },
        pinned: pinned ? true : prev?.key === key ? prev.pinned : false,
      }));
    },
    [clearHideTimer]
  );

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      setTooltip((prev) => (prev && !prev.pinned ? null : prev));
    }, 120);
  }, [clearHideTimer]);

  const togglePin = useCallback(
    (key, targetEl) => {
      clearHideTimer();
      setTooltip((prev) => {
        if (prev && prev.key === key && prev.pinned) {
          return null;
        }
        const rect = targetEl.getBoundingClientRect();
        return {
          key,
          rect: {
            top: rect.top,
            bottom: rect.bottom,
            left: rect.left,
            right: rect.right,
            width: rect.width,
          },
          pinned: true,
        };
      });
    },
    [clearHideTimer]
  );

  const dismiss = useCallback(() => {
    clearHideTimer();
    setTooltip(null);
  }, [clearHideTimer]);

  useEffect(() => {
    if (!tooltip) return undefined;
    const onDocPointerDown = (e) => {
      if (e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('.glossary-term') || e.target.closest('.glossary-tooltip')) {
          return;
        }
      }
      setTooltip(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setTooltip(null);
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onDocPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tooltip]);

  const ctxValue = useMemo(
    () => ({ showTerm, scheduleHide, togglePin, dismiss }),
    [showTerm, scheduleHide, togglePin, dismiss]
  );

  const entry = tooltip ? FOLKLORE_GLOSSARY[tooltip.key] : null;
  let popoverStyle = null;
  if (tooltip && entry && typeof window !== 'undefined') {
    const maxW = Math.min(300, window.innerWidth - 24);
    const centerX = tooltip.rect.left + tooltip.rect.width * 0.5;
    const clampedLeft = Math.max(12, Math.min(window.innerWidth - maxW - 12, centerX - maxW * 0.5));
    const placeAbove = tooltip.rect.top > 165;
    popoverStyle = {
      width: `${maxW}px`,
      left: `${clampedLeft}px`,
      top: placeAbove ? `${Math.max(12, tooltip.rect.top - 10)}px` : `${tooltip.rect.bottom + 10}px`,
      transform: placeAbove ? 'translateY(-100%)' : 'translateY(0)',
    };
  }

  return (
    <GlossaryContext.Provider value={ctxValue}>
      {children}
      {tooltip && entry && popoverStyle && (
        <div
          role="tooltip"
          className={`glossary-tooltip ${mistMode ? 'is-mist-theme' : ''}`}
          style={popoverStyle}
          onMouseEnter={clearHideTimer}
          onMouseLeave={scheduleHide}
        >
          <div className="glossary-tooltip-header">
            <span className="glossary-tooltip-title">
              {lang === 'ml' ? entry.titleMl : entry.titleEn}
            </span>
            <span className="glossary-tooltip-sub">
              {lang === 'ml' ? entry.titleEn : entry.titleMl}
            </span>
          </div>
          <p className="glossary-tooltip-desc">
            {lang === 'ml' ? entry.descMl : entry.descEn}
          </p>
        </div>
      )}
    </GlossaryContext.Provider>
  );
}

/**
 * Automatically detects and softly underlines key Kerala folklore terms
 * (Kavu, Tharavadu, Yakshi, Odiyan, Nilavilakku, Padippura, Ambalakkulam, Theyyam
 * + Malayalam equivalents), revealing a compact smoked-glass tooltip on hover or tap.
 */
export default function GlossaryText({ text }) {
  const ctx = useContext(GlossaryContext);
  if (!text || typeof text !== 'string') return text ?? null;

  const parts = text.split(COMBINED_PATTERN);
  if (parts.length === 1) return text;

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (idx % 2 === 1) {
          const key = resolveGlossaryKey(part);
          if (key && ctx) {
            return (
              <span
                key={`${key}-${idx}`}
                role="button"
                tabIndex={0}
                className="glossary-term"
                onMouseEnter={(e) => ctx.showTerm(key, e.currentTarget, false)}
                onMouseLeave={ctx.scheduleHide}
                onFocus={(e) => ctx.showTerm(key, e.currentTarget, false)}
                onBlur={ctx.scheduleHide}
                onClick={(e) => {
                  e.stopPropagation();
                  ctx.togglePin(key, e.currentTarget);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    ctx.togglePin(key, e.currentTarget);
                  }
                }}
              >
                {part}
              </span>
            );
          }
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
