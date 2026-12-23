import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F4EF",
          padding: "72px",
          fontFamily: "sans-serif",
          color: "#111110",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #D8D4C9",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                backgroundColor: "#B53D24",
              }}
            />
            <div
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {siteConfig.brand.wordmark}
            </div>
          </div>
          <div style={{ fontSize: "20px", color: "#57554F", letterSpacing: "0.06em" }}>
            WEB DESIGN &amp; DEVELOPMENT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            Your Business Deserves More Than Just a Website.
          </div>
          <div style={{ fontSize: "28px", color: "#57554F", maxWidth: "780px" }}>
            Fast, modern, mobile-first websites engineered to build trust and turn visitors into enquiries.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #D8D4C9",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#57554F",
          }}
        >
          <div style={{ display: "flex" }}>{siteConfig.contact.location}</div>
          <div style={{ display: "flex", color: "#111110", fontWeight: 600 }}>
            {`Developer-led by ${siteConfig.founder.name}`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
