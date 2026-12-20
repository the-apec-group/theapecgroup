import { ImageResponse } from "next/og";

export const alt =
  "The APEC Group — One-Stop-Shop Petroleum Equipment, Construction & Compliance";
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #111111 0%, #1b1b1e 60%, #2a1215 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#c62931",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#f87171",
            }}
          >
            THE APEC GROUP · EST. 1989
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            One-Stop-Shop Petroleum Equipment & Construction
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#d4d4d8",
              lineHeight: 1.4,
            }}
          >
            Fuel Tanks · Dispensers · Canopy Imaging · Electrical · Compliance · Financing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a1a1aa",
          }}
        >
          <span>Atlanta, GA · Houston, TX</span>
          <span style={{ color: "#ffffff", fontWeight: 700 }}>
            theapecgroup.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
