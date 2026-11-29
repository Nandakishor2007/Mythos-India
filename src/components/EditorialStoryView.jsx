import React, { useEffect, useRef, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { getLocalizedMyth, getMythById } from '../data/myths';
import { UI_STRINGS } from '../data/i18n';
import MoodImage from './MoodImage';
import GlossaryText, { GlossaryProvider } from './GlossaryText';

function isPortraitSrc(src) {
  return Boolean(src && (src.includes('neeli-portrait') || src.includes('kathanar-portrait')));
}

function getSecondaryEditorialImage(item, lang) {
  const isMl = lang === 'ml';
  if (item.state === 'Kerala' || item.state === 'കേരളം' || item.category === 'kerala') {
    if (item.id === 'kalliyankattu-neeli') {
      return {
        src: `${import.meta.env.BASE_URL}assets/kerala-monsoon-forest.jpg`,
        caption: isMl
          ? 'തെക്കൻ കേരളത്തിലെ മഴമൂടിയ പശ്ചിമഘട്ട വനപാതകളും മഞ്ഞും.'
          : 'Monsoon canopy and mist-covered Western Ghats trails of southern Kerala.',
      };
    }
    if (item.id === 'kadamattathu-kathanar') {
      return {
        src: `${import.meta.env.BASE_URL}assets/nalukettu-rain.jpg`,
        caption: isMl
          ? 'മൺസൂൺ മഴയ്ക്ക് കീഴിലെ പരമ്പരാഗത കേരളീയ ദാരുവാസ്തുവിദ്യ.'
          : 'Traditional Kerala timber architecture sheltered beneath monsoon rain.',
      };
    }
    return {
      src: `${import.meta.env.BASE_URL}assets/nilavilakku-lamp.jpg`,
      caption: isMl
        ? 'കേരളത്തിലെ കാവുകളിലും ക്ഷേത്രങ്ങളിലും സന്ധ്യയ്ക്ക് തെളിയിക്കുന്ന നിലവിളക്ക്.'
        : 'Traditional brass nilavilakku lamp lit at twilight in Kerala sanctuaries.',
    };
  }
  return {
    src: `${import.meta.env.BASE_URL}assets/hero-temple-forest.jpg`,
    caption: isMl
      ? 'സന്ധ്യാമഞ്ഞിലൂടെ തെളിയുന്ന പുരാതന കൽപ്പടവുകൾ.'
      : 'Ancient stone steps emerging through twilight mist.',
  };
}

export default function EditorialStoryView({
  chronicleId,
  lang = 'en',
  onToggleLang,
  mistMode,
  onToggleMistMode,
  isBookmarked,
  onToggleBookmark,
  onSelectChronicle,
  onClose,
}) {
  const rawItem = getMythById(chronicleId);
  const item = getLocalizedMyth(rawItem, lang);
  const t = UI_STRINGS[lang] || UI_STRINGS.en;

  const tocSections = [
    { id: 'ed-story', label: t.tocStory },
    { id: 'ed-origins', label: t.tocOrigins },
    { id: 'ed-lore', label: t.tocLore },
    { id: 'ed-history', label: t.tocHistory },
  ];

  const scrollerRef = useRef(null);
  const [readProgress, setReadProgress] = useState(0);
  const [showStickyTitle, setShowStickyTitle] = useState(false);
  const [activeToc, setActiveToc] = useState('ed-story');

  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }
    setReadProgress(0);
    setShowStickyTitle(false);
    setActiveToc('ed-story');
  }, [chronicleId]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setReadProgress(Math.min(100, Math.max(0, (el.scrollTop / max) * 100)));
    setShowStickyTitle(el.scrollTop > 260);

    let current = 'ed-story';
    for (let i = 0; i < tocSections.length; i += 1) {
      const node = document.getElementById(tocSections[i].id);
      if (node) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.38) {
          current = tocSections[i].id;
        }
      }
    }
    setActiveToc(current);
  };

  const scrollToSection = (id) => {
    const container = scrollerRef.current;
    const node = document.getElementById(id);
    if (container && node) {
      const containerTop = container.getBoundingClientRect().top;
      const nodeTop = node.getBoundingClientRect().top;
      const offsetTop = container.scrollTop + (nodeTop - containerTop) - 82;
      container.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
    }
  };

  const related = (item.relatedLegendIds || [])
    .slice(0, 3)
    .map((id) => getLocalizedMyth(getMythById(id), lang));
  const openerSrc = item.portraitImage || item.heroImage;
  const openerIsPortrait = isPortraitSrc(openerSrc);
  const hasDistinctScene = item.heroImage && item.heroImage !== openerSrc;
  const secondaryScene = hasDistinctScene
    ? { src: item.heroImage, caption: `${item.subtitle} — ${item.region}` }
    : getSecondaryEditorialImage(item, lang);

  return (
    <GlossaryProvider lang={lang} mistMode={mistMode}>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        data-lenis-prevent
        className="editorial-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} — Editorial Chronicle`}
      >
        {/* Razor-thin 1px Top Amber Reading Progress Ember */}
        <div className="ed-progress-track" aria-hidden="true">
          <div className="ed-progress-fill" style={{ width: `${readProgress}%` }} />
        </div>

        <article className={`editorial-page ${mistMode ? 'mist-theme' : ''}`}>
          {/* Quiet Sticky Reading Header */}
          <header className="ed-sticky-bar">
            <button
              type="button"
              onClick={onClose}
              className="minimal-link"
              style={{ color: 'inherit', letterSpacing: lang === 'ml' ? '0.02em' : '0.12em' }}
            >
              <span>{t.returnBtn}</span>
            </button>

            <div
              className="ed-sticky-title"
              style={{
                opacity: showStickyTitle ? 0.9 : 0,
                transform: showStickyTitle ? 'translateY(0)' : 'translateY(6px)',
              }}
            >
              {item.title}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              {onToggleLang && (
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="minimal-link lang-toggle-btn"
                  style={{ color: 'inherit' }}
                  aria-label={lang === 'en' ? 'Switch language to Malayalam' : 'Switch language to English'}
                >
                  <span className={lang === 'en' ? 'is-lang-active' : 'is-lang-muted'}>EN</span>
                  <span className="lang-slash" aria-hidden="true">/</span>
                  <span className={`lang-ml-glyph ${lang === 'ml' ? 'is-lang-active' : 'is-lang-muted'}`}>മല</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleMistMode}
                className="minimal-link"
                style={{ color: 'inherit' }}
              >
                {mistMode ? t.nightMode : t.mistMode}
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(item.id)}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  color: 'inherit',
                }}
              >
                <Bookmark
                  size={16}
                  color={isBookmarked ? '#b88655' : 'currentColor'}
                  fill={isBookmarked ? '#b88655' : 'none'}
                />
              </button>
            </div>
          </header>

          {/* Split Cinematic Editorial Opener */}
          <header className="ed-split-opener">
            <div className="ed-opener-text">
              <div className="region-kicker" style={{ marginBottom: '0.9rem' }}>
                {item.region}
              </div>

              <h1 className="ed-headline" style={{ marginTop: 0 }}>
                {item.title}
              </h1>

              <p className="ed-standfirst ed-muted" style={{ margin: '0' }}>
                <GlossaryText text={item.hook} />
              </p>
            </div>

            <figure style={{ margin: 0 }}>
              <div className={`ed-opener-plate ${openerIsPortrait ? 'is-portrait' : 'is-landscape'}`}>
                <MoodImage src={openerSrc} alt={item.title} />
              </div>
              <figcaption className="ed-caption">{item.subtitle}</figcaption>
            </figure>
          </header>

          <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 clamp(1.25rem, 4vw, 2.5rem)' }}>
            <hr className="ed-hairline" style={{ marginTop: '0.5rem', marginBottom: '3.5rem' }} />
          </div>

          {/* Centered Single-Column Editorial Flow + Sticky Margin TOC */}
          <div className="ed-layout-grid">
            <aside className="ed-toc-aside" aria-label="Story Sections">
              {tocSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`ed-toc-link ${activeToc === sec.id ? 'active' : ''}`}
                >
                  {sec.label}
                </button>
              ))}
            </aside>

            <div className="ed-article-column">
              {/* I. SEAMLESS LONG-FORM STORY */}
              <section id="ed-story">
                <div className="ed-prose">
                  {(item.chapters || []).map((chap, chapIndex) => (
                    <div key={chap.chapterNum} style={{ marginBottom: '3.25rem' }}>
                      <div className="ed-chapter-numeral">{chap.chapterNum}</div>
                      <h2
                        className="ed-section-title"
                        style={{
                          textAlign: 'center',
                          fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
                          marginBottom: '2rem',
                        }}
                      >
                        {chap.title}
                      </h2>

                      {chap.narrative.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className={chapIndex === 0 && pIdx === 0 ? 'ed-dropcap' : ''}
                        >
                          <GlossaryText text={paragraph} />
                        </p>
                      ))}

                      {chap.quote && (
                        <blockquote className="ed-pullquote ed-muted">
                          <GlossaryText text={chap.quote} />
                        </blockquote>
                      )}

                      {/* Secondary Atmospheric Landscape in Longer Stories */}
                      {chapIndex === 0 && item.chapters.length >= 2 && (
                        <figure className="ed-inline-figure is-landscape">
                          <div className="ed-inline-frame">
                            <MoodImage src={secondaryScene.src} alt={secondaryScene.caption} />
                          </div>
                          <figcaption className="ed-caption">{secondaryScene.caption}</figcaption>
                        </figure>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <hr className="ed-hairline" />

              {/* II. ORIGINS & REGIONAL VARIATIONS */}
              <section id="ed-origins">
                <div className="region-kicker" style={{ marginBottom: '0.6rem' }}>
                  {t.tocOrigins}
                </div>
                <h2 className="ed-section-title">{t.originsTitle}</h2>

                <div className="ed-prose">
                  {(item.originAndVariations || []).map((variant) => (
                    <div key={variant.title} style={{ marginBottom: '2.2rem' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 500,
                          fontSize: '1.45rem',
                          margin: '0 0 0.2rem',
                        }}
                      >
                        {variant.title}
                      </h3>
                      <div
                        className="ed-muted"
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.78rem',
                          letterSpacing: lang === 'ml' ? '0.02em' : '0.16em',
                          textTransform: lang === 'ml' ? 'none' : 'uppercase',
                          marginBottom: '0.7rem',
                        }}
                      >
                        {variant.region}
                      </div>
                      <p>
                        <GlossaryText text={variant.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="ed-hairline" />

              {/* III. SUPERNATURAL LORE AS QUIET BOOK MARGINALIA */}
              <section id="ed-lore">
                <div className="region-kicker" style={{ marginBottom: '0.6rem' }}>
                  {t.tocLore}
                </div>
                <h2 className="ed-section-title">{t.loreTitle}</h2>

                <div className="ed-prose">
                  {(item.supernaturalLore || []).map((note, idx) => (
                    <div key={note.trait} className="ed-marginalia">
                      <div
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.76rem',
                          letterSpacing: lang === 'ml' ? '0.02em' : '0.16em',
                          textTransform: lang === 'ml' ? 'none' : 'uppercase',
                          color: 'var(--accent-sage)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        {t.noteLabel} {idx + 1} — {note.trait}
                      </div>
                      <p style={{ margin: 0 }}>
                        <GlossaryText text={note.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="ed-hairline" />

              {/* IV. BORDERLESS TWO-COLUMN SPLIT FOR HISTORY VS FOLKLORE */}
              {item.historyVsFolklore && (
                <section id="ed-history">
                  <div className="region-kicker" style={{ marginBottom: '0.6rem' }}>
                    {t.tocHistory}
                  </div>
                  <h2 className="ed-section-title">{t.historyTitle}</h2>

                  <div className="ed-surface ed-split-grid">
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.76rem',
                          letterSpacing: lang === 'ml' ? '0.02em' : '0.18em',
                          textTransform: lang === 'ml' ? 'none' : 'uppercase',
                          color: 'var(--accent-lamp)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {t.oralMythLabel}
                      </div>
                      <p className="ed-prose" style={{ fontSize: '1.06rem', margin: '0 0 1.25rem' }}>
                        <GlossaryText text={item.historyVsFolklore.folklore} />
                      </p>
                      <p className="ed-prose ed-muted" style={{ fontSize: '1rem', margin: 0 }}>
                        <GlossaryText text={item.historyVsFolklore.ritualTradition} />
                      </p>
                    </div>

                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.76rem',
                          letterSpacing: lang === 'ml' ? '0.02em' : '0.18em',
                          textTransform: lang === 'ml' ? 'none' : 'uppercase',
                          color: 'var(--accent-sage)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {t.documentedHistoryLabel}
                      </div>
                      <p className="ed-prose" style={{ fontSize: '1.06rem', margin: 0 }}>
                        <GlossaryText text={item.historyVsFolklore.documentedHistory} />
                      </p>
                    </div>
                  </div>
                </section>
              )}

              <hr className="ed-hairline" />

              {/* V. DRAMATIC CLEAN "CONTINUE INTO THE MIST" FOOTER */}
              <footer>
                <div className="region-kicker" style={{ marginBottom: '0.5rem' }}>
                  {t.continueKicker}
                </div>
                <h2 className="ed-section-title" style={{ marginBottom: '0.5rem' }}>
                  {t.relatedLegends}
                </h2>

                <div className="ed-continue-grid">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectChronicle(rel.id)}
                      className="ed-continue-link"
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.72rem',
                          letterSpacing: lang === 'ml' ? '0.02em' : '0.2em',
                          textTransform: lang === 'ml' ? 'none' : 'uppercase',
                          color: 'var(--accent-sage)',
                          marginBottom: '0.35rem',
                        }}
                      >
                        {rel.state}
                      </div>
                      <div
                        className="ed-continue-title"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.5rem',
                          lineHeight: 1.22,
                          marginBottom: '0.45rem',
                          transition: 'color 0.3s ease',
                        }}
                      >
                        {rel.title}
                      </div>
                      <div
                        className="ed-muted"
                        style={{
                          fontFamily: 'var(--font-reading)',
                          fontStyle: lang === 'ml' ? 'normal' : 'italic',
                          fontSize: '0.98rem',
                          lineHeight: 1.55,
                        }}
                      >
                        {rel.subtitle}
                      </div>
                    </button>
                  ))}
                </div>
              </footer>
            </div>
          </div>
        </article>
      </div>
    </GlossaryProvider>
  );
}
