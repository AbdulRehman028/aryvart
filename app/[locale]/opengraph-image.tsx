import { ImageResponse } from "next/og";
export const alt = "Aryvart — AI and technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#152b22",
        color: "#f2f5f1",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 38 }}>Aryvart.</div>
      <div style={{ fontSize: 88, letterSpacing: -5, lineHeight: 1.1 }}>
        Intelligence, put to work.
      </div>
      <div style={{ fontSize: 24, color: "#d0ef82" }}>France · Europe</div>
    </div>,
    size,
  );
}
