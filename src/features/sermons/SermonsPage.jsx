import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import sermonsSeed from "../../data/sermons.seed.json";
import { uploadMediaToCloudinary } from "../../lib/cloudinaryUpload";

const LOCAL_STORAGE_KEY = "preacher-sermons-local";

export default function SermonsPage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const [sermons, setSermons] = useState(sermonsSeed);
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [titleAm, setTitleAm] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [date, setDate] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  // Load locally added sermons (since there's no backend DB, we persist in localStorage on this device)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSermons([...parsed, ...sermonsSeed]);
        }
      }
    } catch (_) {}
  }, []);

  const handleAddSermon = async (e) => {
    e.preventDefault();
    setIsError(false);

    if (!titleAm.trim() && !titleEn.trim()) {
      setIsError(true);
      setMsg(isAm ? "እባክዎ የስብከቱን ርዕስ ያስገቡ" : "Please enter a sermon title");
      return;
    }

    if (!file && !youtubeUrl.trim()) {
      setIsError(true);
      setMsg(
        isAm
          ? "እባክዎ የድምጽ/ቪዲዮ ፋይል ይምረጡ ወይም የYouTube ሊንክ ያስገቡ"
          : "Please choose an audio/video file or enter a YouTube link"
      );
      return;
    }

    try {
      setSaving(true);
      setMsg("");

      let mediaUrl = "";
      let mediaType = "youtube";

      if (file) {
        const uploaded = await uploadMediaToCloudinary(file, "Bruk");
        mediaUrl = uploaded.secure_url;
        mediaType = uploaded.resource_type || "video";
      } else {
        // Extract YouTube ID if possible
        const match = youtubeUrl.match(
          /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
        );
        mediaUrl = match ? match[1] : youtubeUrl.trim();
      }

      const newSermon = {
        id: "sermon-" + Date.now(),
        titleAm: titleAm.trim() || titleEn.trim(),
        titleEn: titleEn.trim() || titleAm.trim(),
        date: date || new Date().toISOString().slice(0, 10),
        mediaUrl,
        mediaType,
      };

      const updated = [newSermon, ...sermons];
      setSermons(updated);

      // Save user-added ones to localStorage
      const userAdded = updated.filter((s) => s.id.startsWith("sermon-"));
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userAdded));

      setMsg(
        isAm
          ? "ስብከቱ በተሳካ ሁኔታ ተጨምሯል!"
          : "Sermon added successfully!"
      );

      // Reset form
      setTitleAm("");
      setTitleEn("");
      setDate("");
      setYoutubeUrl("");
      setFile(null);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setIsError(true);
      setMsg((isAm ? "ስህተት: " : "Error: ") + (err.message || "Failed to add sermon"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <h1 style={{ color: "var(--primary)", margin: 0 }}>
          {t("nav.sermons")}
        </h1>

        <button
          onClick={() => setShowForm((s) => !s)}
          style={{
            padding: "8px 14px",
            borderRadius: 10,
            border: "1px solid var(--primary)",
            background: showForm ? "var(--primary)" : "var(--surface)",
            color: showForm ? "#fff" : "var(--primary)",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {showForm
            ? isAm
              ? "ዝጋ"
              : "Close"
            : isAm
            ? "＋ ስብከት አክል"
            : "＋ Add Sermon"}
        </button>
      </div>

      {/* Add Sermon Form */}
      {showForm && (
        <form
          onSubmit={handleAddSermon}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: 18,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ fontWeight: 700, color: "var(--primary-dark)", fontSize: 16 }}>
            {isAm ? "አዲስ ስብከት አክል" : "Add a New Sermon"}
          </div>

          <input
            type="text"
            placeholder={isAm ? "የስብከት ርዕስ (አማርኛ)" : "Sermon Title (Amharic)"}
            value={titleAm}
            onChange={(e) => setTitleAm(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 14,
            }}
          />

          <input
            type="text"
            placeholder={isAm ? "የስብከት ርዕስ (English - optional)" : "Sermon Title (English)"}
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 14,
            }}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 14,
            }}
          />

          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            {isAm
              ? "ከዚህ በታች ፋይል ይምረጡ ወይም የYouTube ሊንክ ያስገቡ (አንዱ በቂ ነው)፦"
              : "Choose a media file below OR paste a YouTube link (one is enough):"}
          </div>

          <input
            type="file"
            accept="audio/*,video/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            style={{ fontSize: 14 }}
          />

          <input
            type="url"
            placeholder={isAm ? "የYouTube ሊንክ (https://youtube.com/...)" : "YouTube link (https://youtube.com/...)"}
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 14,
            }}
          />

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              background: "var(--primary)",
              color: "#fff",
              fontWeight: 700,
              alignSelf: "flex-start",
            }}
          >
            {saving
              ? isAm
                ? "በመላክ ላይ..."
                : "Saving..."
              : isAm
              ? "አስቀምጥ"
              : "Save Sermon"}
          </button>

          {msg && (
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: isError ? "#b00020" : "var(--primary-dark)",
              }}
            >
              {msg}
            </div>
          )}
        </form>
      )}

      {/* Sermons List or Empty State */}
      {sermons.length === 0 ? (
        <div
          style={{
            background: "var(--surface)",
            border: "1px dashed var(--border)",
            borderRadius: "var(--radius)",
            padding: "40px 20px",
            textAlign: "center",
            color: "var(--muted)",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 10 }}>🎙️</div>
          <h2 style={{ margin: "0 0 8px", color: "var(--primary-dark)", fontSize: 20 }}>
            {isAm ? "ስብከቶች ለወደፊት ተዘጋጅተዋል" : "Sermons Ready for the Future"}
          </h2>
          <p style={{ margin: "0 auto", maxWidth: 460, fontSize: 15, lineHeight: 1.7 }}>
            {isAm
              ? "ብሩክ በቅርቡ የስብከት ድምጾችን ወይም ቪዲዮዎችን ሲያዘጋጅ እዚህ ላይ ማከማቸትና ማጋራት ይችላል። አሁን ለመጀመር “＋ ስብከት አክል” ን ይጫኑ።"
              : "Whenever Bruk is ready to share preaching audios or videos, this space is prepared for him. Click '＋ Add Sermon' above to add the first one."}
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {sermons.map((s) => (
            <div
              key={s.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 17, color: "var(--primary-dark)" }}>
                {isAm ? s.titleAm : s.titleEn}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{s.date}</div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                {s.mediaType === "youtube" ? (
                  <a
                    href={`https://www.youtube.com/watch?v=${s.mediaUrl}`}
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
                    }}
                  >
                    ▶ YouTube
                  </a>
                ) : (
                  <a
                    href={s.mediaUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      background: "var(--primary)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 13,
                      textDecoration: "none",
                    }}
                  >
                    ▶ {isAm ? "ስብከቱን አዳምጥ/ተመልከት" : "Play / Watch"}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}