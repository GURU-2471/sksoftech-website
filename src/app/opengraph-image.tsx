import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "SK Softech & Digital Marketing — Your Digital Growth Partner in Pune";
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
          background: "linear-gradient(135deg, #023047 0%, #064362 55%, #219EBC 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: "-0.02em" }}>
            <span style={{ color: "#FFFFFF" }}>SK</span>
            <span style={{ color: "#FFB703" }}>Softech</span>
          </div>
          <div
            style={{
              background: "rgba(255, 183, 3, 0.16)",
              border: "1px solid #FFB703",
              color: "#FFB703",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Pune, Maharashtra &bull; India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.12 }}>
            Websites, E-Commerce, Software &amp; Digital Growth
          </div>
          <div style={{ fontSize: 28, color: "#EAF6FB", lineHeight: 1.4 }}>
            Practical websites, online stores, custom business apps, SEO/AEO/GEO, social media
            reels &amp; paid ads built clearly for growing businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(142, 202, 230, 0.35)",
            paddingTop: 24,
            fontSize: 22,
            color: "#8ECAE6",
          }}
        >
          <span>www.sksoftechdigital.com</span>
          <span style={{ color: "#FFB703", fontWeight: 700 }}>+91 91681 26717</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
