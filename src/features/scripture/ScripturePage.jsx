import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  getDailyVerse,
  getWeeklyVerse,
  getVersesByCategory,
} from "./scriptureUtils";

const CATEGORIES = [
  { key: "all", labelAm: "ሁሉም", labelEn: "All" },
  { key: "psalm", labelAm: "መዝሙራት", labelEn: "Psalms" },
  { key: "gabriel", labelAm: "የገብርኤል ቃላት", labelEn: "Gabriel Verses" },
];

export default function ScripturePage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const [daily, setDaily] = useState(null);
  const [weekly, setWeekly] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    setDaily(getDailyVerse(new Date()));
    setWeekly(getWeeklyVerse(new Date()));
  }, []);

  const list = useMemo(
    () => getVersesByCategory(activeCategory),
    [activeCategory]
  );

  if (!daily || !weekly) {
    return <p>{t("common.loading")}</p>;
  }

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <h1 style={{ color: "var(--primary)", margin: 0 }}>
        {t("nav.scripture")}
      </h1>

      {/* Daily Verse Card */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 22,
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "var(--primary-dark)", fontSize: 18 }}>
          {isAm ? "የዛሬ ቃል" : "Verse of the Day"}
        </h2>
        <p
          style={{
            fontSize: 19,
            lineHeight: 1.75,
            margin: "12px 0",
            fontWeight: 500,
          }}
        >
          “{isAm ? daily.textAm : daily.textEn}”
        </p>
        <div style={{ color: "var(--muted)", fontWeight: 700, marginTop: 8 }}>
          — {isAm ? daily.refAm : daily.refEn}
        </div>
      </div>

      {/* Weekly Psalm Card */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 22,
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "var(--primary-dark)", fontSize: 18 }}>
          {isAm ? "የሳምንቱ መዝሙር" : "Psalm of the Week"}
        </h2>
        <p
          style={{
            fontSize: 19,
            lineHeight: 1.75,
            margin: "12px 0",
            fontWeight: 500,
          }}
        >
          “{isAm ? weekly.textAm : weekly.textEn}”
        </p>
        <div style={{ color: "var(--muted)", fontWeight: 700, marginTop: 8 }}>
          — {isAm ? weekly.refAm : weekly.refEn}
        </div>
      </div>

      {/* All Verses Section */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ margin: 0, color: "var(--primary-dark)", fontSize: 19 }}>
          {isAm ? "ሁሉም ቅዱሳት መጻሕፍት" : "All Scripture Verses"}
        </h2>

        {/* Category Tabs */}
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

        {/* List of all filtered verses */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {list.map((v) => (
            <div
              key={v.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 18,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--primary)",
                  marginBottom: 6,
                }}
              >
                {isAm ? v.refAm : v.refEn}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.75,
                  fontWeight: 500,
                }}
              >
                {isAm ? v.textAm : v.textEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}