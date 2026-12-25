import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Thimar - Shariah-compliant micro-investing";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#080B14",
          backgroundImage:
            "radial-gradient(60% 60% at 15% 15%, rgba(109,90,230,0.35), transparent 70%), radial-gradient(60% 60% at 90% 20%, rgba(61,245,166,0.22), transparent 65%), radial-gradient(80% 80% at 50% 120%, rgba(30,122,84,0.35), transparent 70%)",
          color: "#E8EBF2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 44 }}>
            <div style={{ width: 16, height: 16, borderRadius: 16, background: "#1E7A54" }} />
            <div style={{ width: 20, height: 26, borderRadius: 20, background: "#2FB77E" }} />
            <div style={{ width: 26, height: 40, borderRadius: 26, background: "#3DF5A6" }} />
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            thimar<span style={{ color: "#3DF5A6" }}>.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#3DF5A6",
              fontSize: 24,
            }}
          >
            Concept project, not a real company
          </div>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
            Invest from 100 SAR.
          </div>
          <div style={{ fontSize: 34, color: "#8A93A8", maxWidth: 820 }}>
            Fractional sukuk and funds. Periodic distributions, transparent fees.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
