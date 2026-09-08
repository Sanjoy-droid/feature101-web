import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "feature101 - Full-stack features. Copy. Paste. Ship.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bg = "#1e1e2e";
const card = "#181825";
const fg = "#cdd6f4";
const brand = "#89b4fa";
const lavender = "#b4befe";
const muted = "#a6adc8";
const border = "rgba(137,180,250,0.22)";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: bg,
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: `radial-gradient(${border} 1px, transparent 1px)`,
          backgroundSize: "26px 26px",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          background:
            "radial-gradient(ellipse 700px 400px at 50% 20%, rgba(137,180,250,0.22), transparent 65%)",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 56px",
          borderBottom: `1px solid ${border}`,
          zIndex: 1,
        }}
      >
        <div
          style={{ display: "flex", fontSize: 21, fontWeight: 700, color: fg }}
        >
          feature<span style={{ color: brand }}>101</span>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 14, color: muted }}>
          <span>Docs</span>
          <span>Features</span>
          <span>Pricing</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flex: 1,
          justifyContent: "center",
          textAlign: "center",
          padding: "0 60px",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            background: card,
            border: `1px solid ${border}`,
            fontSize: 13,
            color: lavender,
            marginBottom: 22,
          }}
        >
          <span>⚡</span>
          <span>Open registry · Full-stack primitives</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.14,
          }}
        >
          <span style={{ color: fg }}>Full-stack features.</span>
          <span style={{ color: lavender }}>Copy. Paste. Ship.</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 19,
            color: muted,
            maxWidth: 700,
          }}
        >
          One command. Component, hook, store, server action, database model.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 30,
            padding: "12px 22px",
            borderRadius: 10,
            background: card,
            border: `1px solid ${border}`,
            fontSize: 16,
            fontFamily: "monospace",
            color: brand,
          }}
        >
          <span style={{ color: muted }}>$</span>
          <span>npx feature101@latest add auth</span>
        </div>

        <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "13px 28px",
              borderRadius: 10,
              background: brand,
              color: "#181825",
              fontSize: 17,
              fontWeight: 700,
              boxShadow: "0 8px 24px -6px rgba(137,180,250,0.55)",
            }}
          >
            Get Started
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "13px 28px",
              borderRadius: 10,
              border: `1px solid ${border}`,
              background: "rgba(137,180,250,0.06)",
              color: fg,
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            Browse Features
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          height: 4,
          width: "100%",
          background: `linear-gradient(90deg, ${brand}, ${lavender})`,
        }}
      />
    </div>,
    size,
  );
}
