import React, { useEffect, useState } from 'react';
import bgmPlayer from '../audio/bgmPlayer';
import rainAudio from '../audio/rainAudio';
import { UI_STRINGS } from '../data/i18n';

export default function TopBar({
  onReturnHome,
  onOpenArchive,
  onOpenSaved,
  lang = 'en',
  onToggleLang,
}) {
  const [audioState, setAudioState] = useState(bgmPlayer.getState());
  const [rainState, setRainState] = useState(rainAudio.getState());

  useEffect(() => {
    const unsubBgm = bgmPlayer.subscribe(setAudioState);
    const unsubRain = rainAudio.subscribe(setRainState);
    return () => {
      unsubBgm();
      unsubRain();
    };
  }, []);

  const t = UI_STRINGS[lang] || UI_STRINGS.en;
  const isSoundActive = !audioState.muted && audioState.isPlaying;

  return (
    <header className="top-bar">
      <button
        type="button"
        onClick={onReturnHome}
        className="top-bar-wordmark"
      >
        MYTHOS INDIA
      </button>

      <nav className="top-bar-nav" aria-label="Primary Navigation">
        <button
          type="button"
          onClick={onOpenArchive}
          className="minimal-link"
        >
          {t.archive}
        </button>

        <button
          type="button"
          onClick={onOpenSaved}
          className="minimal-link"
        >
          {t.saved}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="minimal-link lang-toggle-btn"
          aria-label={lang === 'en' ? 'Switch language to Malayalam' : 'Switch language to English'}
        >
          <span className={lang === 'en' ? 'is-lang-active' : 'is-lang-muted'}>EN</span>
          <span className="lang-slash" aria-hidden="true">/</span>
          <span className={`lang-ml-glyph ${lang === 'ml' ? 'is-lang-active' : 'is-lang-muted'}`}>മല</span>
        </button>

        <div
          className="sound-menu-wrap"
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              bgmPlayer.toggleMute();
            }}
            className="minimal-link sound-trigger"
            aria-label={audioState.muted ? 'Unmute background music' : 'Mute background music'}
          >
            <span
              className={`audio-bars ${isSoundActive ? 'is-active' : ''}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </span>
            <span>{audioState.muted ? t.muted : t.sound}</span>
          </button>

          <div className="sound-dropdown" role="menu" aria-label="Background Music Controls">
            <button
              type="button"
              role="menuitem"
              onClick={(e) => {
                e.stopPropagation();
                bgmPlayer.toggleMute();
              }}
              className="sound-drop-item"
            >
              <span>{audioState.muted ? t.play : t.mute}</span>
              <span className="sound-drop-value">
                {audioState.muted ? t.off : t.on}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={(e) => {
                e.stopPropagation();
                bgmPlayer.nextTrack();
              }}
              className="sound-drop-item"
            >
              <span>{t.nextTrack}</span>
              <span className="sound-drop-value">→</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={(e) => {
                e.stopPropagation();
                bgmPlayer.togglePlayMode();
              }}
              className="sound-drop-item"
            >
              <span>{t.mode}</span>
              <span className="sound-drop-value">
                {audioState.playMode === 'shuffle' ? t.shuffle : t.order}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={(e) => {
                e.stopPropagation();
                rainAudio.toggleRain();
              }}
              className="sound-drop-item"
            >
              <span>{t.rain}</span>
              <span className="sound-drop-value">
                {rainState.rainEnabled ? t.on : t.off}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
