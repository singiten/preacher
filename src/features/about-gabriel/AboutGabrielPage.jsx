import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import gabrielData from "../../data/about-gabriel.json";

export default function AboutGabrielPage() {
  const { i18n } = useTranslation();
  const isAm = i18n.language === "am";

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <h1 style={{ color: "var(--primary)", margin: "0 0 4px" }}>
          {isAm ? gabrielData.titleAm : gabrielData.titleEn}
        </h1>
        <div style={{ color: "var(--muted)", fontSize: 16 }}>
          {isAm ? gabrielData.subtitleAm : gabrielData.subtitleEn}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {gabrielData.sections.map((sec, idx) => (
          <div
            key={idx}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: 20,
            }}
          >
            <h2
              style={{
                marginTop: 0,
                marginBottom: 8,
                fontSize: 19,
                color: "var(--primary-dark)",
              }}
            >
              {isAm ? sec.headingAm : sec.headingEn}
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 17,
                lineHeight: 1.85,
                color: "var(--text)",
              }}
            >
              {isAm ? sec.textAm : sec.textEn}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link
          to="/mezmur"
          style={{
            padding: "10px 16px",
            borderRadius: 10,
            background: "var(--primary)",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {isAm ? "የገብርኤልን መዝሙር አዳምጥ →" : "Listen to St. Gabriel Mezmur →"}
        </Link>

        <Link
          to="/scripture"
          style={{
            padding: "10px 16px",
            borderRadius: 10,
            border: "1px solid var(--primary)",
            background: "var(--surface)",
            color: "var(--primary)",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {isAm ? "ተዛማጅ ቅዱስ ቃል →" : "Related Scripture →"}
        </Link>
      </div>
    </section>
  );
}
