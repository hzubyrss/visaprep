import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "VisaPrep — AI Visa, Career & Academic Voice Interview Simulator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #0F766E 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "14px",
              background: "#1E3A8A",
              border: "2px solid rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            V
          </div>
          <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            VisaPrep
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Practice Visa, Career &amp; Academic Interviews with AI.
          </div>
          <div style={{ fontSize: "25px", color: "#CBD5E1", lineHeight: 1.4 }}>
            US B1/B2 &amp; F-1 • UK &amp; Canada • Job &amp; University Panels • Readiness Reports
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          <div
            style={{
              background: "#0F766E",
              padding: "12px 24px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Try Free Interactive Demo
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.14)",
              padding: "12px 24px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            visaprepai.com &bull; Web &amp; Android
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
