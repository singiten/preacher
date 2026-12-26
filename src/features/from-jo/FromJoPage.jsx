import { useTranslation } from "react-i18next";
import joData from "../../data/jo-message.json";

export default function FromJoPage() {
  const { t, i18n } = useTranslation();
  const isAm = i18n.language === "am";

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <h1 style={{ color: "var(--primary)", margin: 0 }}>
        {t("nav.fromJo")}
      </h1>

      <article
        style={{
          background: "#fffdf8",
          border: "1px solid #e8dfcc",
          borderRadius: "var(--radius)",
          padding: "28px 24px",
          boxShadow: "0 6px 20px rgba(107, 63, 160, 0.06)",
          lineHeight: 1.9,
          fontSize: 18,
        }}
      >
        <p style={{ fontSize: 20, fontWeight: 700, color: "var(--primary-dark)", marginTop: 0 }}>
          {isAm ? joData.greetingAm : joData.greetingEn}
        </p>

        {(isAm ? joData.bodyAm : joData.bodyEn).map((para, idx) => (
          <p key={idx} style={{ margin: "14px 0", color: "var(--text)" }}>
            {para}
          </p>
        ))}

        <div
          style={{
            marginTop: 24,
            textAlign: "right",
            fontWeight: 700,
            fontSize: 19,
            color: "var(--primary)",
          }}
        >
          — {isAm ? joData.signatureAm : joData.signatureEn}
        </div>
      </article>
    </section>
  );
}