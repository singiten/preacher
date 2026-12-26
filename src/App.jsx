import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from "./features/home/HomePage";
import ScripturePage from "./features/scripture/ScripturePage";
import CalendarPage from "./features/calendar/CalendarPage";
import MezmurPage from "./features/mezmur/MezmurPage";
import GalleryPage from "./features/gallery/GalleryPage";
import FromJoPage from "./features/from-jo/FromJoPage";
import AboutGabrielPage from "./features/about-gabriel/AboutGabrielPage";
import SermonsPage from "./features/sermons/SermonsPage";
import AudioPlayer from "./components/AudioPlayer";
import { getOfflineAudioUrl } from "./lib/offlineAudio";

function LangToggle() {
  const { i18n } = useTranslation();
  const next = i18n.language === "am" ? "en" : "am";
  return (
    <button
      onClick={() => i18n.changeLanguage(next)}
      style={{
        padding: "6px 12px",
        borderRadius: 10,
        border: "1px solid var(--border)",
        background: "var(--surface)",
        fontWeight: 700,
        color: "var(--text)",
      }}
      aria-label="Switch language"
    >
      {next === "en" ? "EN" : "አማ"}
    </button>
  );
}

function InstallButton() {
  const [deferred, setDeferred] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    if (window.__deferredPrompt) setDeferred(window.__deferredPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!deferred) return null;

  return (
    <button
      onClick={async () => {
        deferred.prompt();
        await deferred.userChoice;
        setDeferred(null);
        window.__deferredPrompt = null;
      }}
      style={{
        padding: "6px 12px",
        borderRadius: 10,
        border: "none",
        background: "var(--primary)",
        color: "#fff",
        fontWeight: 700,
      }}
    >
      ⤓ Install
    </button>
  );
}

function useOnline() {
  const [online, setOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, []);
  return online;
}

function Shell({ children }) {
  const { t, i18n } = useTranslation();
  const online = useOnline();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const links = [
    ["/", "home"],
    ["/scripture", "scripture"],
    ["/mezmur", "mezmur"],
    ["/calendar", "calendar"],
    ["/gallery", "gallery"],
    ["/sermons", "sermons"],
    ["/from-jo", "fromJo"],
    ["/about-gabriel", "aboutGabriel"],
  ];

  return (
    <div style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <strong style={{ color: "var(--primary)" }}>{t("app.title")}</strong>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <InstallButton />
          <LangToggle />
        </div>
      </header>

      {!online && (
        <div
          style={{
            background: "#f5c542",
            color: "#1f1a24",
            textAlign: "center",
            fontSize: 13,
            padding: "4px 8px",
            fontWeight: 700,
          }}
        >
          {t("common.offline")}
        </div>
      )}

      <nav
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          padding: "8px 12px",
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {links.map(([to, key]) => (
          <Link
            key={to}
            to={to}
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              whiteSpace: "nowrap",
              fontWeight: pathname === to ? 700 : 400,
              background: pathname === to ? "var(--primary)" : "transparent",
              color: pathname === to ? "#fff" : "var(--text)",
            }}
          >
            {t(`nav.${key}`)}
          </Link>
        ))}
      </nav>

      <main
        style={{
          flex: 1,
          padding: 18,
          maxWidth: 900,
          margin: "0 auto",
          width: "100%",
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);

  const handlePlayTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    setIsPlaying((p) => !p);
  };

  const playRelative = useCallback(
    async (direction) => {
      if (!currentTrack || queue.length === 0) return;
      const idx = queue.findIndex((t) => t.id === currentTrack.id);
      if (idx === -1) return;
      const nextIdx = (idx + direction + queue.length) % queue.length;
      const nextTrack = queue[nextIdx];
      const offlineUrl = await getOfflineAudioUrl(nextTrack.id);
      setCurrentTrack({
        ...nextTrack,
        playUrl: offlineUrl || nextTrack.audioUrl,
      });
      setIsPlaying(true);
    },
    [currentTrack, queue]
  );

  const handleNext = () => playRelative(1);
  const handlePrev = () => playRelative(-1);

  const handleQueueChange = useCallback((list) => {
    setQueue(list);
  }, []);

  return (
    <BrowserRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/scripture" element={<ScripturePage />} />
          <Route
            path="/mezmur"
            element={
              <MezmurPage
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onPlayTrack={handlePlayTrack}
                onTogglePlay={handleTogglePlay}
                onQueueChange={handleQueueChange}
              />
            }
          />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/sermons" element={<SermonsPage />} />
          <Route path="/from-jo" element={<FromJoPage />} />
          <Route path="/about-gabriel" element={<AboutGabrielPage />} />
        </Routes>
      </Shell>

      <AudioPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
        onClose={() => {
          setCurrentTrack(null);
          setIsPlaying(false);
        }}
      />
    </BrowserRouter>
  );
}