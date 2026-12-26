import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getDailyVerse } from "../scripture/scriptureUtils";
import {
  ETHIOPIAN_MONTHS_AM,
  ETHIOPIAN_MONTHS_EN,
  ETHIOPIAN_WEEKDAYS_AM,
  ETHIOPIAN_WEEKDAYS_EN,
  getTodayEthiopian,
  daysUntilNextGabriel,
  isStGabrielDay,
} from "../../lib/ethiopianCalendar";

const BRUK_IMAGE =
  "https://res.cloudinary.com/dfvmoabzt/image/upload/v1798294168/bruk_1_drtvi0.jpg";
const GABRIEL_IMAGE =
  "https://res.cloudinary.com/dfvmoabzt/image/upload/v1798294234/602286150217727936_kqvyes.jpg";

const NAV_CARDS = [
  {
    to: "/scripture",
    icon: "📖",
    titleAm: "ቅዱስ ቃል",
    titleEn: "Scripture",
    descAm: "የዛሬና የሳምንቱ መዝሙር",
    descEn: "Verse of the Day & Psalm of the Week",
  },
  {
    to: "/mezmur",
    icon: "🎵",
    titleAm: "መዝሙር",
    titleEn: "Mezmur",
    descAm: "ከመስመር ውጭ የሚሰራ የመዝሙር መዝገብ",
    descEn: "Offline audio library for Mezmur",
  },
  {
    to: "/calendar",
    icon: "📅",
    titleAm: "የቤተክርስቲያን አቆጣጠር",
    titleEn: "Church Calendar",
    descAm: "የኢትዮጵያ ኦርቶዶክስ ዘመን አቆጣጠር",
    descEn: "Ethiopian Orthodox calendar & feasts",
  },
  {
    to: "/gallery",
    icon: "🖼️",
    titleAm: "ፎቶዎች",
    titleEn: "Gallery",
    descAm: "የብሩክና የቤተክርስቲያን ፎቶዎች",
    descEn: "Photos of Bruk & the church",
  },
  {
    to: "/sermons",
    icon: "🎙️",
    titleAm: "ስብከቶች",
    titleEn: "Sermons",
    descAm: "የወደፊት ስብከቶች መዝገብ",
    descEn: "Future sermon archive",
  },
  {
    to: "/from-jo",
    icon: "💌",
    titleAm: "ከጆ",
    titleEn: "From Jo",
    descAm: "ከወንድምህ ጆ የተላከ መልእክት",
    descEn: "A personal letter from Jo",
  },
  {
    to: "/about-gabriel",
    icon: "👼",
    titleAm: "ስለ ገብርኤል",
    titleEn: "About Gabriel",
    descAm: "ስለ ቅዱስ ገብርኤል መልእክተኝነትና አማላጅነት",
    descEn: "St. Gabriel's role & intercession",
  },
];

export default function HomePage() {
  const { i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const dailyVerse = useMemo(() => getDailyVerse(new Date()), []);
  const todayEth = useMemo(() => getTodayEthiopian(), []);
  const daysToGabriel = useMemo(() => daysUntilNextGabriel(new Date()), []);
  const todayIsGabriel = useMemo(() => isStGabrielDay(new Date()), []);

  const monthName = isAm
    ? ETHIOPIAN_MONTHS_AM[todayEth.month - 1]
    : ETHIOPIAN_MONTHS_EN[todayEth.month - 1];

  const weekdayName = isAm
    ? ETHIOPIAN_WEEKDAYS_AM[new Date().getDay()]
    : ETHIOPIAN_WEEKDAYS_EN[new Date().getDay()];

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes floatReverse {
          0%, 100% { transform: translateY(-5px); }
          50% { transform: translateY(5px); }
        }
        @keyframes fadeSlideLeft {
          from { opacity: 0; transform: translateX(-24px) scale(0.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes fadeSlideRight {
          from { opacity: 0; transform: translateX(24px) scale(0.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.35); }
          50% { box-shadow: 0 0 0 12px rgba(255, 215, 0, 0); }
        }
        .hero-avatar-left {
          animation: fadeSlideLeft 0.9s ease-out both, floatSlow 4.5s ease-in-out 0.9s infinite;
        }
        .hero-avatar-right {
          animation: fadeSlideRight 0.9s ease-out both, floatReverse 5s ease-in-out 0.9s infinite;
        }
        .hero-avatar-ring {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        @media (max-width: 640px) {
          .hero-media-strip {
            flex-direction: column !important;
            gap: 14px !important;
          }
          .hero-avatar {
            width: 100px !important;
            height: 100px !important;
          }
          .hero-title {
            font-size: 20px !important;
          }
          .hero-subtitle {
            font-size: 14px !important;
          }
        }
      `}</style>

      {/* Hero */}
      <div
        style={{
          background: "linear-gradient(135deg, #6b3fa0 0%, #4e2d78 100%)",
          color: "#fff",
          borderRadius: 18,
          padding: "24px 18px",
          boxShadow: "0 8px 24px rgba(107, 63, 160, 0.25)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Media Strip: Bruk (Right) | St. Gabriel (Left) centered on mobile */}
        <div
          className="hero-media-strip"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            marginBottom: 16,
          }}
        >
          {/* St. Gabriel Image - Left (face never cut) */}
          <div
            className="hero-avatar-left"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              className="hero-avatar-ring hero-avatar"
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                padding: 3,
                background: "linear-gradient(135deg, #ffd86b, #ffffff, #c59bff)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#2a1545",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={GABRIEL_IMAGE}
                  alt={isAm ? "ቅዱስ ገብርኤል" : "St. Gabriel"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                />
              </div>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                opacity: 0.95,
                textShadow: "0 1px 4px rgba(0,0,0,0.4)",
              }}
            >
              {isAm ? "ቅዱስ ገብርኤል" : "St. Gabriel"}
            </span>
          </div>

          {/* Bruk Image - Right */}
          <div
            className="hero-avatar-right"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              className="hero-avatar"
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                padding: 3,
                background: "linear-gradient(135deg, #ffffff, #ffd86b)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#2a1545",
                  overflow: "hidden",
                }}
              >
                <img
                  src={BRUK_IMAGE}
                  alt="Bruk"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
              </div>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                opacity: 0.95,
                textShadow: "0 1px 4px rgba(0,0,0,0.4)",
              }}
            >
              {isAm ? "ብሩክ" : "Bruk"}
            </span>
          </div>
        </div>

        {/* Center Date / Greeting */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 13, opacity: 0.9, marginBottom: 4 }}>
            {weekdayName}፣ {monthName} {todayEth.day}፣ {todayEth.year} {isAm ? "ዓ.ም." : "E.C."}
          </div>
          <h1 className="hero-title" style={{ margin: "0 0 6px", fontSize: 24, lineHeight: 1.3 }}>
            {isAm ? "እንኳን ደህና መጡ፣ ብሩክ" : "Welcome, Bruk"}
          </h1>
          <p className="hero-subtitle" style={{ margin: "0 auto", fontSize: 15, opacity: 0.95, lineHeight: 1.5, maxWidth: 420 }}>
            {isAm
              ? "ይህ ድረ-ገጽ ለእርስዎ የተዘጋጀ የቅዱስ ገብርኤል መንፈሳዊ ስጦታ ነው።"
              : "A spiritual gift of St. Gabriel prepared just for you."}
          </p>
        </div>

        {/* Gabriel countdown pill */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.16)",
              padding: "8px 14px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            <span>👼</span>
            <span>
              {todayIsGabriel
                ? isAm
                  ? "ዛሬ የቅዱስ ገብርኤል በዓል (19ኛው ቀን) ነው!"
                  : "Today is St. Gabriel's Day (the 19th)!"
                : isAm
                ? `የቅዱስ ገብርኤል ቀጣይ በዓል በ${daysToGabriel} ቀናት`
                : `Next St. Gabriel's Day in ${daysToGabriel} days`}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            to="/mezmur"
            style={{
              padding: "10px 18px",
              borderRadius: 10,
              background: "#fff",
              color: "var(--primary-dark)",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            🎵 {isAm ? "መዝሙር አዳምጥ" : "Listen to Mezmur"}
          </Link>

          <Link
            to="/scripture"
            style={{
              padding: "10px 18px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.18)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              border: "1px solid rgba(255,255,255,0.35)",
            }}
          >
            📖 {isAm ? "የዛሬ ቃል" : "Today's Verse"}
          </Link>
        </div>
      </div>

      {/* Verse of the Day Preview */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 20,
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "var(--primary)",
            marginBottom: 6,
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {isAm ? "የዛሬ ቃል" : "Verse of the Day"}
        </div>
        <p style={{ margin: "0 0 8px", fontSize: 18, lineHeight: 1.7, fontWeight: 500 }}>
          “{isAm ? dailyVerse.textAm : dailyVerse.textEn}”
        </p>
        <div style={{ color: "var(--muted)", fontWeight: 700, fontSize: 14 }}>
          — {isAm ? dailyVerse.refAm : dailyVerse.refEn}
        </div>
      </div>

      {/* Navigation Cards */}
      <div>
        <h2 style={{ margin: "0 0 12px", fontSize: 18, color: "var(--primary-dark)" }}>
          {isAm ? "ክፍሎች" : "Sections"}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 12,
          }}
        >
          {NAV_CARDS.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 14,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 24 }}>{card.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--primary-dark)" }}>
                {isAm ? card.titleAm : card.titleEn}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}>
                {isAm ? card.descAm : card.descEn}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}