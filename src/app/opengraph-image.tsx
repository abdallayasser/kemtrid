import { ImageResponse } from "next/og";

export const alt =
  "Kemtrid — Productized Web Elevation, Brand Systems & App MVPs";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#08080A",
          color: "#F3F0E8",
          padding: "56px 64px",
          border: "1px solid #232429",
          position: "relative",
        }}
      >
        {/* Top architectural rail */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #232429",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="52"
              height="36"
              viewBox="0 0 64 44"
              fill="none"
            >
              <polygon points="4,40 30,4 28,40" fill="#F3F0E8" />
              <polygon points="33,4 46,19 33,27 38,16" fill="#F3F0E8" />
              <polygon points="47.5,21 56,30 37,29" fill="#C8A464" />
              <polygon points="33,31 59.5,38 59.5,40 40,40" fill="#F3F0E8" />
            </svg>
            <div
              style={{
                width: "1px",
                height: "28px",
                backgroundColor: "#232429",
              }}
            />
            <span
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: "0.28em",
                color: "#F3F0E8",
              }}
            >
              KEMTRID
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #C8A464",
              padding: "8px 16px",
              fontSize: 14,
              letterSpacing: "0.18em",
              color: "#C8A464",
            }}
          >
            FOUNDING COHORT // EUR MODELS
          </div>
        </div>

        {/* Main display proposition */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <span
            style={{
              fontSize: 15,
              letterSpacing: "0.22em",
              color: "#8E8D8A",
            }}
          >
            PRODUCTIZED ENGINEERING STUDIO
          </span>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#F3F0E8",
              maxWidth: "960px",
            }}
          >
            Web Elevation, Brand Systems &amp; Shippable Software MVPs.
          </div>
        </div>

        {/* Bottom model strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #232429",
            paddingTop: "24px",
            fontSize: 16,
            color: "#8E8D8A",
          }}
        >
          <span>MODEL 01: WEB ELEVATION (7-10D)</span>
          <span style={{ color: "#C8A464" }}>|</span>
          <span>MODEL 02: BRAND + FLAGSHIP (14-21D)</span>
          <span style={{ color: "#C8A464" }}>|</span>
          <span>MODEL 03: MODULAR APP / MVP (21-30D)</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
