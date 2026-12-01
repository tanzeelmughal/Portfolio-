import { ImageResponse } from "next/og";
import { seoPortfolioData } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(184,255,0,0.18) 0%, rgba(184,255,0,0) 45%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              backgroundColor: "#b8ff00",
              color: "#050505",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {seoPortfolioData.initials}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#b8ff00",
            }}
          >
            SEO Specialist
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          {seoPortfolioData.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#b8ff00",
            marginBottom: 28,
          }}
        >
          {seoPortfolioData.role}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            lineHeight: 1.4,
            color: "#a1a1aa",
            maxWidth: 950,
          }}
        >
          {seoPortfolioData.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
