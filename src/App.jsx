import React, { useState } from "react";

export default function App() {
  const [color1, setColor1] = useState("#6366f1");
  const [color2, setColor2] = useState("#0ea5e9");
  const [angle, setAngle] = useState(120);

  const presets = [
    ["#6366f1", "#0ea5e9"],
    ["#8b5cf6", "#ec4899"],
    ["#0f172a", "#1e293b"],
    ["#2563eb", "#9333ea"],
    ["#020617", "#0f172a"],
    ["#312e81", "#1d4ed8"],
  ];

  const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  const copyCSS = () => {
    navigator.clipboard.writeText(`background: ${gradient};`);
    alert("CSS Copied ✅");
  };

  const gradientDefinitions = [
    {
      type: "Linear Gradient",
      code: "linear-gradient(90deg, #6366f1, #0ea5e9)",
      desc: "Colors blend along a straight line from start to end.",
    },
    {
      type: "Radial Gradient",
      code: "radial-gradient(circle, #6366f1, #0ea5e9)",
      desc: "Colors radiate outward from a central point.",
    },
    {
      type: "Conic Gradient",
      code: "conic-gradient(#6366f1, #0ea5e9, #ec4899)",
      desc: "Colors rotate around a center point, like a pie chart.",
    },
    {
      type: "Repeating Gradient",
      code: "repeating-linear-gradient(45deg, #6366f1 0px, #6366f1 20px, #0ea5e9 20px, #0ea5e9 40px)",
      desc: "Gradient repeats infinitely to create patterns.",
    },
    {
      type: "Color Stops / Shades",
      code: "linear-gradient(90deg, #6366f1 0%, #3b82f6 50%, #0ea5e9 100%)",
      desc: "Multiple colors at specific positions for smooth transition.",
    },
  ];

  return (
    <div style={styles.site}>
      {/* ================= HEADER ================= */}
      <div style={styles.headerWrapper}>
        <div style={styles.header}>
          <div style={styles.logo}>Gradify</div>
          <div style={styles.rightHeader}>
            <div style={styles.nav}>
              <span>Home</span>
              <span>Features</span>
              <span>Presets</span>
              <span>Pricing</span>
              <span>Contact</span>
            </div>
            <button style={styles.headerBtn}>Get Started</button>
          </div>
        </div>
      </div>

      {/* ================= HERO ================= */}
      <section style={{ ...styles.hero, background: gradient }}>
        <div style={styles.main}>
          <div>
            <h1 style={styles.title}>Professional CSS Gradient Generator</h1>
            <p style={styles.subtitle}>
              Build clean, production-ready gradients for modern websites.
            </p>

            <div style={styles.card}>
              <div style={styles.field}>
                <label>First Color</label>
                <input
                  type="color"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                />
              </div>
              <div style={styles.field}>
                <label>Second Color</label>
                <input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                />
              </div>
              <div style={styles.field}>
                <label>Angle: {angle}°</label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                />
              </div>
              <div style={styles.code}>background: {gradient};</div>
              <button style={styles.copyBtn} onClick={copyCSS}>
                Copy CSS
              </button>
            </div>
          </div>

          <div style={styles.previewCard}>
            <div style={{ ...styles.preview, background: gradient }}></div>
            <h3>Live Preview</h3>
            <p style={styles.previewText}>
              Exact output you will get on a real website.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section style={styles.darkSection}>
        <div style={styles.container}>
          <h2>Why Designers Love Gradify</h2>
          <div style={styles.featureGrid}>
            {["⚡ Instant Preview", "🎨 Full Color Control", "📋 One-Click Copy", "📱 Fully Responsive", "⚙️ Production Ready", "💻 Developer Friendly"].map((feature, i) => (
              <div
                key={i}
                style={styles.featureCard}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-6px) scale(1.02)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0) scale(1)"}
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section style={styles.darkSectionAlt}>
        <div style={styles.container}>
          <h2>How It Works</h2>
          <div style={styles.steps}>
            {["Pick Colors","Set Angle","Live Preview","Copy CSS","Use in Project"].map((step, i) => (
              <div
                key={i}
                style={styles.step}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRESETS ================= */}
      <section style={styles.darkSection}>
        <div style={styles.container}>
          <h2>Popular Presets</h2>
          <div style={styles.presetGrid}>
            {presets.map((p, i) => (
              <div
                key={i}
                onClick={() => { setColor1(p[0]); setColor2(p[1]); }}
                style={{
                  height: 120,
                  borderRadius: 16,
                  cursor: "pointer",
                  background: `linear-gradient(135deg, ${p[0]}, ${p[1]})`,
                  boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
                  transition: "all 0.4s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.06)";
                  e.currentTarget.style.boxShadow = "0 28px 60px rgba(0,0,0,0.65)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 18px 50px rgba(0,0,0,0.5)";
                }}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section style={styles.cta}>
        <h2>Design Like a Pro With Gradify</h2>
        <p style={{ opacity: 0.85 }}>
          Create beautiful gradients in seconds for your next project.
        </p>
        <button style={styles.ctaBtn}>Start Generating</button>
      </section>

      {/* ================= GRADIENT GUIDE ================= */}
      <section style={{ ...styles.darkSectionAlt, paddingTop: 80 }}>
        <div style={styles.container}>
          <h2>CSS Gradients Guide</h2>
          <p style={{ color: "#cbd5f5", marginBottom: 24 }}>
            Learn different types of CSS gradients with live examples.
          </p>
          <div style={styles.gradientGuideGrid}>
            {gradientDefinitions.map((g, i) => (
              <div key={i} style={styles.gradientCard}>
                <div
                  style={{
                    height: 120,
                    borderRadius: 16,
                    marginBottom: 12,
                    background: g.code,
                  }}
                ></div>
                <h3 style={{ marginBottom: 6 }}>{g.type}</h3>
                <p style={{ fontSize: 13, marginBottom: 6 }}>{g.desc}</p>
                <div style={styles.code}>{g.code};</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <div style={styles.footer}>
        © {new Date().getFullYear()} Gradify — Built for Modern UI Designers
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  site: { minHeight: "100vh", width: "100vw", overflowX: "hidden", fontFamily: "Inter, system-ui, sans-serif", background: "#020617", color: "#e5e7eb" },
  headerWrapper: { width: "100%", background: "rgba(2,6,23,0.95)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100 },
  header: { width: "100%", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { fontSize: 24, fontWeight: 800, color: "#f8fafc" },
  rightHeader: { display: "flex", alignItems: "center", gap: 22 },
  nav: { display: "flex", gap: 20, fontSize: 14, color: "#cbd5f5", cursor: "pointer" },
  headerBtn: { background: "linear-gradient(135deg,#6366f1,#3b82f6)", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 12, cursor: "pointer", fontWeight: 700, marginRight: "16px", boxShadow: "0 6px 18px rgba(0,0,0,0.45)", transition: "all 0.3s" },
  hero: { padding: "90px 24px" },
  main: { maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 50 },
  title: { fontSize: 42, color: "#f8fafc" },
  subtitle: { color: "#e0e7ff", marginBottom: 26 },
  card: { background: "rgba(15,23,42,0.75)", backdropFilter: "blur(14px)", padding: 26, borderRadius: 20, display: "flex", flexDirection: "column", gap: 14, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" },
  field: { display: "flex", flexDirection: "column", gap: 6 },
  code: { background: "#020617", padding: 12, borderRadius: 10, fontFamily: "monospace", fontSize: 12, color: "#38bdf8" },
  copyBtn: { background: "linear-gradient(135deg,#6366f1,#3b82f6)", border: "none", padding: 12, borderRadius: 10, cursor: "pointer", fontWeight: 700, color: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,0.45)", transition: "all 0.3s" },
  previewCard: { background: "rgba(15,23,42,0.75)", backdropFilter: "blur(14px)", padding: 26, borderRadius: 20, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" },
  preview: { width: "100%", height: 240, borderRadius: 16, marginBottom: 14 },
  previewText: { color: "#cbd5f5" },
  darkSection: { padding: "100px 24px", background: "#020617" },
  darkSectionAlt: { padding: "100px 24px", background: "#020617", borderTop: "1px solid rgba(255,255,255,0.08)" },
  container: { maxWidth: 1200, margin: "0 auto" },
  featureGrid: { marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 25 },
  featureCard: { background: "rgba(30,41,59,0.9)", padding: 30, borderRadius: 16, textAlign: "center", fontWeight: 600, boxShadow: "0 8px 28px rgba(0,0,0,0.45)", transition: "all 0.3s" },
  steps: { marginTop: 30, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 22, textAlign: "center", fontWeight: 600 },
  step: { background: "rgba(30,41,59,0.9)", padding: 22, borderRadius: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.45)" },
  presetGrid: { marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 22 },
  cta: { padding: "120px 24px", textAlign: "center", background: "linear-gradient(135deg,#020617,#1e1b4b)" },
  ctaBtn: { marginTop: 24, padding: "14px 28px", borderRadius: 14, border: "none", background: "linear-gradient(135deg,#6366f1,#3b82f6)", fontWeight: 700, cursor: "pointer", color: "#fff", fontSize: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.45)", transition: "all 0.3s" },
  footer: { background: "#020617", borderTop: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", textAlign: "center", padding: 22, fontSize: 13 },
  gradientGuideGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24, marginTop: 40 },
  gradientCard: { background: "rgba(30,41,59,0.85)", borderRadius: 16, padding: 16, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", transition: "all 0.3s" },
};
