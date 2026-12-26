import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  ETHIOPIAN_MONTHS_AM,
  ETHIOPIAN_MONTHS_EN,
  ETHIOPIAN_WEEKDAYS_AM,
  ETHIOPIAN_WEEKDAYS_EN,
  buildEthiopianMonthMatrix,
  getTodayEthiopian,
  isKulubiGabriel,
} from "../../lib/ethiopianCalendar";

export default function CalendarPage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  const todayEth = useMemo(() => getTodayEthiopian(), []);
  const [viewYear, setViewYear] = useState(todayEth.year);
  const [viewMonth, setViewMonth] = useState(todayEth.month);

  const months = isAm ? ETHIOPIAN_MONTHS_AM : ETHIOPIAN_MONTHS_EN;
  const weekdays = isAm ? ETHIOPIAN_WEEKDAYS_AM : ETHIOPIAN_WEEKDAYS_EN;

  const weeks = useMemo(
    () => buildEthiopianMonthMatrix(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const goPrev = () => {
    if (viewMonth === 1) {
      setViewMonth(13);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNext = () => {
    if (viewMonth === 13) {
      setViewMonth(1);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isToday = (day) =>
    day &&
    viewYear === todayEth.year &&
    viewMonth === todayEth.month &&
    day === todayEth.day;

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h1 style={{ color: "var(--primary)", margin: 0 }}>
        {t("nav.calendar")}
      </h1>

      {/* Header controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "12px 16px",
        }}
      >
        <button
          onClick={goPrev}
          style={{
            padding: "6px 12px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--bg)",
            fontWeight: 700,
          }}
        >
          ‹
        </button>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "var(--primary-dark)" }}>
            {months[viewMonth - 1]} {viewYear}
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            {isAm ? "የኢትዮጵያ ኦርቶዶክስ ቤተክርስቲያን አቆጣጠር" : "Ethiopian Orthodox Calendar"}
          </div>
        </div>

        <button
          onClick={goNext}
          style={{
            padding: "6px 12px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--bg)",
            fontWeight: 700,
          }}
        >
          ›
        </button>
      </div>

      {/* Calendar Grid */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 12,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            textAlign: "center",
            fontWeight: 700,
            color: "var(--muted)",
            fontSize: 13,
            marginBottom: 6,
          }}
        >
          {weekdays.map((w) => (
            <div key={w} style={{ padding: "4px 0" }}>
              {w}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {weeks.map((week, wi) => (
            <div
              key={wi}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: 6,
              }}
            >
              {week.map((day, di) => {
                const gabrielDay = day === 19;
                const today = isToday(day);
                return (
                  <div
                    key={di}
                    style={{
                      height: 48,
                      borderRadius: 10,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      background: today
                        ? "var(--primary)"
                        : gabrielDay
                        ? "rgba(107, 63, 160, 0.12)"
                        : day
                        ? "var(--bg)"
                        : "transparent",
                      color: today ? "#fff" : "var(--text)",
                      border: gabrielDay && !today ? "1px solid var(--primary)" : "1px solid transparent",
                      fontWeight: gabrielDay || today ? 700 : 400,
                      fontSize: 15,
                    }}
                  >
                    <span>{day || ""}</span>
                    {gabrielDay && (
                      <span style={{ fontSize: 9, color: today ? "#fff" : "var(--primary)" }}>
                        {isAm ? "ገብርኤል" : "Gabriel"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          fontSize: 13,
          color: "var(--muted)",
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <span>
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: 3,
              background: "var(--primary)",
              marginRight: 6,
            }}
          />
          {isAm ? "ዛሬ" : "Today"}
        </span>
        <span>
          <span
            style={{
              display: "inline-block",
              width: 12,
              height: 12,
              borderRadius: 3,
              background: "rgba(107, 63, 160, 0.12)",
              border: "1px solid var(--primary)",
              marginRight: 6,
            }}
          />
          {isAm ? "የቅዱስ ገብርኤል በዓል (19ኛው ቀን)" : "St. Gabriel's Day (19th of each month)"}
        </span>
      </div>
    </section>
  );
}