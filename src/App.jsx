import React, { useEffect, useRef, useState } from 'react';
import NightVideoBackground from './components/NightVideoBackground';
import MonsoonRainCanvas from './components/MonsoonRainCanvas';
import AtmosphericSmokeCanvas from './components/AtmosphericSmokeCanvas';
import FrontBatsCanvas from './components/FrontBatsCanvas';
import NilavilakkuCursorGlow from './components/NilavilakkuCursorGlow';
import EntranceCurtain from './components/EntranceCurtain';
import TopBar from './components/TopBar';
import SpatialJourney from './components/SpatialJourney';
import EditorialStoryView from './components/EditorialStoryView';
import ArchiveOverlay from './components/ArchiveOverlay';
import { SPATIAL_SCENES } from './data/myths';
import { loadStoredLang, saveStoredLang } from './data/i18n';
import bgmPlayer from './audio/bgmPlayer';
import rainAudio from './audio/rainAudio';

const BOOKMARKS_KEY = 'mythos_india_bookmarks_v2';
const MIST_MODE_KEY = 'mythos_india_mist_mode_v1';

export default function App() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [openStoryId, setOpenStoryId] = useState(null);
  const [archiveTab, setArchiveTab] = useState(null);
  const [lang, setLang] = useState(loadStoredLang);
  const [hasEntered, setHasEntered] = useState(false);
  const [showEntrance, setShowEntrance] = useState(true);
  const [storyTransition, setStoryTransition] = useState(false);

  const curtainTimerRef = useRef(null);
  const storyTransitionTimerRef = useRef(null);

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [mistMode, setMistMode] = useState(() => {
    try {
      return localStorage.getItem(MIST_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const scrollVelocityRef = useRef(0);
  const cursorPlaneRef = useRef({ x: 0, y: 0 });
  const sceneProgressRef = useRef(0);
  const isOverlayOpen = Boolean(openStoryId || archiveTab);
  const activeScene = SPATIAL_SCENES[activeSceneIndex] || SPATIAL_SCENES[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    saveStoredLang(lang);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(MIST_MODE_KEY, String(mistMode));
    } catch {
      // ignore
    }
  }, [mistMode]);

  useEffect(() => () => {
    if (curtainTimerRef.current) clearTimeout(curtainTimerRef.current);
    if (storyTransitionTimerRef.current) clearTimeout(storyTransitionTimerRef.current);
  }, []);

  // Lock background scroll cleanly when Entrance Curtain, Story Reader, or Archive is open
  useEffect(() => {
    if (isOverlayOpen || showEntrance) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOverlayOpen, showEntrance]);

  const triggerSmokeTransition = () => {
    setStoryTransition(true);
    if (storyTransitionTimerRef.current) clearTimeout(storyTransitionTimerRef.current);
    storyTransitionTimerRef.current = setTimeout(() => {
      setStoryTransition(false);
    }, 950);
  };

  const handleEnterCurtain = () => {
    setHasEntered(true);
    if (!bgmPlayer.getState().unlocked) {
      bgmPlayer.unlockAndPlay();
    }
    rainAudio.syncPlayback();
    if (curtainTimerRef.current) clearTimeout(curtainTimerRef.current);
    curtainTimerRef.current = setTimeout(() => {
      setShowEntrance(false);
    }, 720);
  };

  // 3-stage progressive video background filter:
  // 1. 'sharp': Entrance Screen & Hero (activeSceneIndex === 0) -> blur(0px)
  // 2. 'overview': Myth Overview pages (activeSceneIndex > 0) -> blur(7px)
  // 3. 'reader': Full-Screen Story Reader -> blur(26px) + soft dark scrim
  const videoStage = openStoryId
    ? 'reader'
    : !hasEntered || activeSceneIndex === 0
    ? 'sharp'
    : 'overview';

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ml' : 'en'));
  };

  const handleBeginJourney = () => {
    setActiveSceneIndex(1);
  };

  const handleOpenStory = (id) => {
    triggerSmokeTransition();
    setOpenStoryId(id);
  };

  const handleCloseStory = () => {
    triggerSmokeTransition();
    setOpenStoryId(null);
  };

  const toggleBookmark = (id) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <NightVideoBackground
        videoStage={videoStage}
        cursorPlaneRef={cursorPlaneRef}
      />
      <MonsoonRainCanvas
        storyOpen={Boolean(openStoryId)}
        archiveOpen={Boolean(archiveTab)}
        storyMistTheme={mistMode}
        scrollVelocityRef={scrollVelocityRef}
        cursorPlaneRef={cursorPlaneRef}
      />
      <AtmosphericSmokeCanvas
        sceneId={openStoryId || activeScene.id}
        sceneIndex={openStoryId ? Math.max(1, activeSceneIndex) : activeSceneIndex}
        isStoryOpen={Boolean(openStoryId)}
        isArchiveOpen={Boolean(archiveTab)}
        storyMistTheme={mistMode}
        scrollVelocityRef={scrollVelocityRef}
        cursorPlaneRef={cursorPlaneRef}
      />
      <FrontBatsCanvas
        active={activeSceneIndex === 0 && !isOverlayOpen && !showEntrance}
        cursorPlaneRef={cursorPlaneRef}
      />
      <NilavilakkuCursorGlow
        isStoryOpen={Boolean(openStoryId)}
        storyMistTheme={mistMode}
      />
      <div className="viewport-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {!openStoryId && hasEntered && (
        <TopBar
          onReturnHome={() => setActiveSceneIndex(0)}
          onOpenArchive={() => setArchiveTab('all')}
          onOpenSaved={() => setArchiveTab('saved')}
          lang={lang}
          onToggleLang={handleToggleLang}
        />
      )}

      {hasEntered && (
        <div
          className="stage-enter-reveal"
          style={{
            display: openStoryId ? 'none' : 'block',
          }}
        >
          <SpatialJourney
            activeIndex={activeSceneIndex}
            onChangeActiveIndex={setActiveSceneIndex}
            isOverlayOpen={isOverlayOpen || showEntrance}
            lang={lang}
            onBeginJourney={handleBeginJourney}
            onOpenStory={handleOpenStory}
            onLightningFlash={() => {
              rainAudio.scheduleDistantThunder();
            }}
            scrollVelocityRef={scrollVelocityRef}
            cursorPlaneRef={cursorPlaneRef}
            sceneProgressRef={sceneProgressRef}
          />
        </div>
      )}

      {openStoryId && (
        <div className="story-reader-enter">
          <EditorialStoryView
            chronicleId={openStoryId}
            lang={lang}
            onToggleLang={handleToggleLang}
            mistMode={mistMode}
            onToggleMistMode={() => setMistMode((v) => !v)}
            isBookmarked={bookmarks.includes(openStoryId)}
            onToggleBookmark={toggleBookmark}
            onSelectChronicle={handleOpenStory}
            onClose={handleCloseStory}
          />
        </div>
      )}

      {storyTransition && (
        <div className="smoke-transition-veil" aria-hidden="true">
          <div className="smoke-plume smoke-plume--primary" />
          <div className="smoke-plume smoke-plume--secondary" />
        </div>
      )}

      {archiveTab && (
        <ArchiveOverlay
          initialTab={archiveTab}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onOpenStory={handleOpenStory}
          onClose={() => setArchiveTab(null)}
          lang={lang}
        />
      )}

      {showEntrance && (
        <EntranceCurtain lang={lang} onEnter={handleEnterCurtain} />
      )}
    </>
  );
}
