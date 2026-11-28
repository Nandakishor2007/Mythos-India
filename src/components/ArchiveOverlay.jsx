import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { ALL_MYTHS, getLocalizedMyth } from '../data/myths';
import { UI_STRINGS } from '../data/i18n';

const FILTER_IDS = [
  'all',
  'Kerala',
  'Mythical Beings',
  'Haunted Mysteries',
  'Ancient & Regional',
  'saved',
];

export default function ArchiveOverlay({
  initialTab = 'all',
  bookmarks,
  onToggleBookmark,
  onOpenStory,
  onClose,
  lang = 'en',
}) {
  const [filter, setFilter] = useState(initialTab === 'saved' ? 'saved' : 'all');
  const [query, setQuery] = useState('');
  const t = UI_STRINGS[lang] || UI_STRINGS.en;

  useEffect(() => {
    setFilter(initialTab === 'saved' ? 'saved' : 'all');
  }, [initialTab]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_MYTHS.filter((rawItem) => {
      if (filter === 'saved' && !bookmarks.includes(rawItem.id)) return false;
      if (filter !== 'all' && filter !== 'saved' && rawItem.filterCategory !== filter) {
        return false;
      }
      if (!q) return true;
      const ml = rawItem.ml;
      return (
        rawItem.title.toLowerCase().includes(q) ||
        rawItem.region.toLowerCase().includes(q) ||
        rawItem.state.toLowerCase().includes(q) ||
        rawItem.hook.toLowerCase().includes(q) ||
        Boolean(ml && (
          ml.title?.toLowerCase().includes(q) ||
          ml.region?.toLowerCase().includes(q) ||
          ml.state?.toLowerCase().includes(q) ||
          ml.hook?.toLowerCase().includes(q)
        ))
      );
    }).map((rawItem) => getLocalizedMyth(rawItem, lang));
  }, [filter, query, bookmarks, lang]);

  return (
    <div
      data-lenis-prevent
      className="archive-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t.archive}
    >
      <div style={{ width: 'min(820px, 100%)', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '3rem',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="minimal-link"
            style={{ color: 'var(--text-mist)' }}
          >
            <span>{t.returnBtn}</span>
          </button>
        </div>

        <div className="region-kicker" style={{ marginBottom: '0.6rem' }}>
          {t.archiveKicker} • {ALL_MYTHS.length} {t.legendsCount}
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            margin: '0 0 2rem',
            lineHeight: 1.12,
            display: 'inline-block',
          }}
        >
          {filter === 'saved' ? t.savedChronicles : t.legendsAndFolklore}
        </h2>

        {/* Minimal Underline Search & Text Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.5rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid rgba(226, 234, 231, 0.1)',
          }}
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            style={{
              flex: '1 1 220px',
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-mist)',
              fontFamily: 'var(--font-reading)',
              fontSize: '1.15rem',
              fontStyle: lang === 'ml' ? 'normal' : 'italic',
            }}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem' }}>
            {FILTER_IDS.map((fId) => (
              <button
                key={fId}
                type="button"
                onClick={() => setFilter(fId)}
                className={`quiet-switch-btn ${filter === fId ? 'active' : ''}`}
              >
                {t.filters[fId]}
              </button>
            ))}
          </div>
        </div>

        {/* Flat Equal-Level Hairline Directory */}
        {list.length === 0 ? (
          <p
            style={{
              fontFamily: 'var(--font-reading)',
              fontStyle: lang === 'ml' ? 'normal' : 'italic',
              fontSize: '1.2rem',
              color: 'var(--text-ash)',
              padding: '2.5rem 0',
            }}
          >
            {filter === 'saved' ? t.emptySaved : t.emptySearch}
          </p>
        ) : (
          <div>
            {list.map((item) => {
              const saved = bookmarks.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="archive-list-item"
                  onClick={() => {
                    onClose();
                    onOpenStory(item.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onClose();
                      onOpenStory(item.id);
                    }
                  }}
                >
                  <div>
                    <div
                      className="archive-item-title"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)',
                        lineHeight: 1.25,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-reading)',
                        fontStyle: lang === 'ml' ? 'normal' : 'italic',
                        fontSize: '1rem',
                        color: 'var(--text-ash)',
                        marginTop: '0.2rem',
                      }}
                    >
                      {item.subtitle}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: '0.74rem',
                        letterSpacing: lang === 'ml' ? '0.02em' : '0.18em',
                        textTransform: lang === 'ml' ? 'none' : 'uppercase',
                        color: 'var(--accent-sage)',
                      }}
                    >
                      {item.state}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(item.id);
                      }}
                      aria-label={`Bookmark ${item.title}`}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        color: 'var(--text-ash)',
                      }}
                    >
                      <Bookmark
                        size={15}
                        color={saved ? '#b88655' : 'currentColor'}
                        fill={saved ? '#b88655' : 'none'}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
