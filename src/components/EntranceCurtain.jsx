import React, { useEffect, useState } from 'react';
import { UI_STRINGS } from '../data/i18n';
import bgmPlayer from '../audio/bgmPlayer';
import rainAudio from '../audio/rainAudio';

/**
 * Minimal Editorial Entrance Screen
 * - Sharp moonlit kavu video, falling rain, and low mist remain 100% visible behind the UI
 * - Subtle top-right SOUND ON / OFF control (sound attempts to start on mount with
 *   instant silent fallback on first pointerdown/click/keydown)
 * - Sleek silver-slate luxury Enter button with moonlight sheen sweep & arrow glide
 */
export default function EntranceCurtain({ lang = 'en', onEnter }) {
  const [dissolving, setDissolving] = useState(false);
  const [audioState, setAudioState] = useState(bgmPlayer.getState());
  const t = UI_STRINGS[lang] || UI_STRINGS.en;

  useEffect(() => {
    const unsub = bgmPlayer.subscribe(setAudioState);
    return unsub;
  }, []);

  const handleToggleSound = (e) => {
    e.stopPropagation();
    bgmPlayer.toggleMute();
    rainAudio.syncPlayback();
  };

  const handleEnter = () => {
    if (dissolving) return;
    setDissolving(true);
    onEnter?.();
  };

  const isSoundOn = !audioState.muted;

  return (
    <div
      className={`entrance-curtain ${dissolving ? 'is-dissolving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="MYTHOS INDIA Entrance"
    >
      <div className="entrance-edge-vignette" aria-hidden="true" />

      <div className="entrance-top-bar">
        <button
          type="button"
          onClick={handleToggleSound}
          className="minimal-link entrance-sound-btn"
          aria-label={isSoundOn ? 'Turn sound off' : 'Turn sound on'}
        >
          <span
            className={`audio-bars ${isSoundOn && audioState.isPlaying ? 'is-active' : ''}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
          <span>
            {lang === 'ml'
              ? isSoundOn
                ? 'ശബ്ദം ഓൺ'
                : 'ശബ്ദം ഓഫ്'
              : isSoundOn
              ? 'Sound On'
              : 'Sound Off'}
          </span>
        </button>
      </div>

      <div className="entrance-center">
        <div className="entrance-eyebrow">{t.entranceEyebrow}</div>

        <h1 className="entrance-title">MYTHOS INDIA</h1>

        <button
          type="button"
          onClick={handleEnter}
          className="entrance-enter-btn"
          autoFocus
        >
          <span className="entrance-moon-dot" aria-hidden="true" />
          <span className="entrance-btn-label">{t.enterCurtainBtn}</span>
          <span className="entrance-btn-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
