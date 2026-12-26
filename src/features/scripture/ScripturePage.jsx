import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getDailyVerse, getWeeklyVerse } from "./scriptureUtils";

export default function ScripturePage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const [daily, setDaily] = useState(null);
  const [weekly, setWeekly] = useState(null);

  useEffect(() => {
    setDaily(getDailyVerse(new Date()));
    setWeekly(getWeeklyVerse(new Date()));
  }, []);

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
          padding: 24,
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "var(--primary-dark)", fontSize: 18 }}>
          {isAm ? "የዛሬ ቃል" : "Verse of the Day"}
        </h2>
        <p
          style={{
            fontSize: 20,
            lineHeight: 1.7,
            margin: "12px 0",
            fontWeight: 500,
          }}
        >
          “{isAm ? daily.textAm : daily.textEn}”
        </p>
        <div
          style={{
            color: "var(--muted)",
            fontWeight: 700,
            marginTop: 8,
          }}
        >
          — {isAm ? daily.refAm : daily.refEn}
        </div>
      </div>

      {/* Weekly Psalm Card */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 24,
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "var(--primary-dark)", fontSize: 18 }}>
          {isAm ? "የሳምንቱ መዝሙር" : "Psalm of the Week"}
        </h2>
        <p
          style={{
            fontSize: 20,
            lineHeight: 1.7,
            margin: "12px 0",
            fontWeight: 500,
          }}
        >
          “{isAm ? weekly.textAm : weekly.textEn}”
        </p>
        <div
          style={{
            color: "var(--muted)",
            fontWeight: 700,
            marginTop: 8,
          }}
        >
          — {isAm ? weekly.refAm : weekly.refEn}
        </div>
      </div>
    </section>
  );
}