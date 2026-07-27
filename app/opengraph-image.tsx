import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "feature101 - Full-stack features. Copy. Paste. Ship.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "hsl(287, 35%, 9%)",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#b4befe"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="14" y="14" width="4" height="6" rx="2" />
        <rect x="6" y="4" width="4" height="6" rx="2" />
        <path d="M6 20h4" />
        <path d="M14 10h4" />
        <path d="M6 14h2v6" />
        <path d="M14 4h2v6" />
      </svg>
      <div style={{ fontSize: 72, fontWeight: 700, marginTop: 24 }}>
        feature101
      </div>
      <div style={{ fontSize: 30, opacity: 0.75, marginTop: 20 }}>
        Full-stack features. Copy. Paste. Ship.
      </div>
    </div>,
    size,
  );
}
