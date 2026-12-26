import { useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function AudioPlayer({
  track,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onClose,
  isOfflineReady,
}) {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current || !track) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, track]);

  if (!track) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        zIndex: 50,
        boxShadow: "0 -4px 12px rgba(0,0,0,0.06)",
      }}
    >
      <audio
        ref={audioRef}
        src={track.playUrl || track.audioUrl}
        onEnded={onNext}
        preload="metadata"
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 14,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {isAm ? track.titleAm : track.titleEn}
        </div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {isOfflineReady
            ? isAm
              ? "ከመስመር ውጭ ተቀምጧል"
              : "Saved offline"
            : isAm
            ? "ከመስመር ላይ"
            : "Online stream"}
        </div>
      </div>

      <button
        onClick={onPrev}
        aria-label="Previous"
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          fontWeight: 700,
        }}
      >
        ⏮
      </button>

      <button
        onClick={onTogglePlay}
        aria-label="Play/Pause"
        style={{
          padding: "8px 14px",
          borderRadius: 10,
          border: "none",
          background: "var(--primary)",
          color: "#fff",
          fontWeight: 700,
          fontSize: 15,
        }}
      >
        {isPlaying ? "⏸" : "▶"}
      </button>

      <button
        onClick={onNext}
        aria-label="Next"
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          fontWeight: 700,
        }}
      >
        ⏭
      </button>

      <button
        onClick={onClose}
        aria-label="Close player"
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid var(--border)",
          background: "var(--bg)",
        }}
      >
        ✕
      </button>
    </div>
  );
}