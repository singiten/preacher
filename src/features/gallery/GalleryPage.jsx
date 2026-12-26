import { useState } from "react";
import { useTranslation } from "react-i18next";
import gallerySeed from "../../data/gallery.seed.json";
import { uploadImageToCloudinary } from "../../lib/driveUpload";

const CATEGORIES = [
  { key: "all", labelAm: "ሁሉም", labelEn: "All" },
  { key: "bruk", labelAm: "ብሩክ", labelEn: "Bruk" },
  { key: "church", labelAm: "ቤተክርስቲያን", labelEn: "Church" },
];

export default function GalleryPage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const [activeCategory, setActiveCategory] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const [showUpload, setShowUpload] = useState(false);
  const [file, setFile] = useState(null);
  const [uploader, setUploader] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");

  const filtered =
    activeCategory === "all"
      ? gallerySeed
      : gallerySeed.filter((g) => g.category === activeCategory);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setUploadMsg(isAm ? "እባክዎ ፎቶ ይምረጡ" : "Please select an image");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setUploadMsg(isAm ? "ፎቶው ከ8MB መብለጥ የለበትም" : "Image must be under 8MB");
      return;
    }

    try {
      setUploading(true);
      setUploadMsg("");
      await uploadImageToCloudinary(file, uploader);
      setUploadMsg(
        isAm
          ? "ፎቶው በተሳካ ሁኔታ ተልኳል! አመሰግናለሁ።"
          : "Photo uploaded successfully! Thank you."
      );
      setFile(null);
      setUploader("");
    } catch (err) {
      setUploadMsg(
        isAm
          ? "ማስቀመጥ አልተቻለም። እባክዎ እንደገና ይሞክሩ።"
          : "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h1 style={{ color: "var(--primary)", margin: 0 }}>
          {t("nav.gallery")}
        </h1>

        <button
          onClick={() => setShowUpload((s) => !s)}
          style={{
            padding: "8px 14px",
            borderRadius: 10,
            border: "1px solid var(--primary)",
            background: showUpload ? "var(--primary)" : "var(--surface)",
            color: showUpload ? "#fff" : "var(--primary)",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {showUpload
            ? isAm
              ? "ዝጋ"
              : "Close"
            : isAm
            ? "＋ ፎቶ ላክ"
            : "＋ Upload Photo"}
        </button>
      </div>

      {showUpload && (
        <form
          onSubmit={handleUpload}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ fontWeight: 700, color: "var(--primary-dark)" }}>
            {isAm ? "ፎቶ ወደ መዝገብ ላክ" : "Send a photo to the gallery"}
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            {isAm
              ? "የተመረጡ ፎቶዎች ወደ Cloudinary ይላካሉ (በኋላ ላይ ይገመገማሉ)።"
              : "Uploaded photos go to Cloudinary for review before appearing in the gallery."}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            style={{ fontSize: 14 }}
          />

          <input
            type="text"
            placeholder={isAm ? "ስምዎ (አማራጭ)" : "Your name (optional)"}
            value={uploader}
            onChange={(e) => setUploader(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              fontSize: 14,
            }}
          />

          <button
            type="submit"
            disabled={uploading}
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
            {uploading
              ? isAm
                ? "በመላክ ላይ..."
                : "Uploading..."
              : isAm
              ? "ላክ"
              : "Upload"}
          </button>

          {uploadMsg && (
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--primary-dark)" }}>
              {uploadMsg}
            </div>
          )}
        </form>
      )}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                padding: "8px 14px",
                borderRadius: 12,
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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 14,
        }}
      >
        {filtered.map((img) => (
          <div
            key={img.id}
            onClick={() => setLightbox(img)}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              overflow: "hidden",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ aspectRatio: "4 / 3", background: "#eee", overflow: "hidden" }}>
              <img
                src={img.imageUrl}
                alt={isAm ? img.titleAm : img.titleEn}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: 10, fontWeight: 700, fontSize: 14, color: "var(--primary-dark)" }}>
              {isAm ? img.titleAm : img.titleEn}
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <img
            src={lightbox.imageUrl}
            alt={isAm ? lightbox.titleAm : lightbox.titleEn}
            style={{ maxWidth: "100%", maxHeight: "80vh", borderRadius: 12 }}
          />
          <div style={{ color: "#fff", marginTop: 14, fontWeight: 700, fontSize: 16 }}>
            {isAm ? lightbox.titleAm : lightbox.titleEn}
          </div>
          <div style={{ color: "#ccc", fontSize: 13, marginTop: 4 }}>
            {isAm ? "ለመዝጋት እዚህ ይንኩ" : "Tap anywhere to close"}
          </div>
        </div>
      )}
    </section>
  );
}