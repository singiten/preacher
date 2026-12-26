import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import mezmurList from "../../data/mezmur.seed.json";
import {
  isAudioDownloaded,
  downloadAudioOffline,
  removeOfflineAudio,
  getOfflineAudioUrl,
} from "../../lib/offlineAudio";

const CATEGORIES = [
  { key: "all", labelAm: "ሁሉም", labelEn: "All" },
  { key: "lord", labelAm: "የጌታ መዝሙራት", labelEn: "Mezmurat for Our Lord" },
  { key: "mary", labelAm: "የእመቤታችን መዝሙራት", labelEn: "Mezmurat for St. Mary" },
  { key: "gebriel", labelAm: "የቅዱስ ገብርኤል መዝሙራት", labelEn: "Mezmurat for St. Gabriel" },
  { key: "michael", labelAm: "የቅዱስ ሚካኤል መዝሙራት", labelEn: "Mezmurat for St. Michael" },
];

export default function MezmurPage({
  currentTrack,
  isPlaying,
  onPlayTrack,
  onTogglePlay,
  onQueueChange,
}) {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const [activeCategory, setActiveCategory] = useState("all");
  const [downloaded, setDownloaded] = useState({});
  const [busyId, setBusyId] = useState(null);

  const filteredTracks = useMemo(() => {
    if (activeCategory === "all") return mezmurList;
    return mezmurList.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  // Keep parent queue updated with current filtered list for Next/Prev
  useEffect(() => {
    if (onQueueChange) onQueueChange(filteredTracks);
  }, [filteredTracks, onQueueChange]);

  // Check which tracks are already offline
  useEffect(() => {
    let mounted = true;
    async function check() {
      const map = {};
      for (const m of mezmurList) {
        map[m.id] = await isAudioDownloaded(m.id);
      }
      if (mounted) setDownloaded(map);
    }
    check();
    return () => {
      mounted = false;
    };
  }, []);

  const handleDownload = async (track) => {
    try {
      setBusyId(track.id);
      await downloadAudioOffline(track.id, track.audioUrl);
      setDownloaded((prev) => ({ ...prev, [track.id]: true }));
    } catch (err) {
      alert(isAm ? "ማውረድ አልተቻለም" : "Download failed");
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveDownload = async (track) => {
    await removeOfflineAudio(track.id);
    setDownloaded((prev) => ({ ...prev, [track.id]: false }));
  };

  const handlePlay = async (track) => {
    if (currentTrack?.id === track.id) {
      onTogglePlay();
      return;
    }

    const offlineUrl = await getOfflineAudioUrl(track.id);
    onPlayTrack({
      ...track,
      playUrl: offlineUrl || track.audioUrl,
    });
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 90 }}>
      <h1 style={{ color: "var(--primary)", margin: 0 }}>
        {t("nav.mezmur")}
      </h1>

      {/* Category Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 4,
        }}
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                whiteSpace: "nowrap",
                border: active ? "none" : "1px solid var(--border)",
                background: active ? "var(--primary)" : "var(--surface)",
                color: active ? "#fff" : "var(--text)",
                fontWeight: active ? 700 : 500,
                fontSize: 14,
              }}
            >
              {isAm ? cat.labelAm : cat.labelEn}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filteredTracks.map((track) => {
          const isCurrent = currentTrack?.id === track.id;
          const isSaved = downloaded[track.id];
          const isBusy = busyId === track.id;

          return (
            <div
              key={track.id}
              style={{
                background: "var(--surface)",
                border: isCurrent
                  ? "2px solid var(--primary)"
                  : "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17, color: "var(--primary-dark)" }}>
                    {isAm ? track.titleAm : track.titleEn}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>
                    {isAm ? track.artistAm : track.artistEn}
                  </div>
                </div>

                <button
                  onClick={() => handlePlay(track)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 10,
                    border: "none",
                    background: "var(--primary)",
                    color: "#fff",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {isCurrent && isPlaying ? "⏸" : "▶"}
                </button>
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {isSaved ? (
                  <button
                    onClick={() => handleRemoveDownload(track)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid var(--primary)",
                      background: "rgba(107,63,160,0.1)",
                      color: "var(--primary-dark)",
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    {isAm ? "✓ ተቀምጧል (አጥፋ)" : "✓ Saved (Remove)"}
                  </button>
                ) : (
                  <button
                    disabled={isBusy}
                    onClick={() => handleDownload(track)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      background: "var(--bg)",
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    {isBusy
                      ? isAm
                        ? "በማውረድ ላይ..."
                        : "Downloading..."
                      : isAm
                      ? "⬇ ከመስመር ውጭ አውርድ"
                      : "⬇ Download offline"}
                  </button>
                )}

                {track.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid #ff0000",
                      color: "#cc0000",
                      fontWeight: 700,
                      fontSize: 13,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    ▶ YouTube
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}