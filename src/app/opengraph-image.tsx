import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Ethan Smith · Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          backgroundColor: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(250, 204, 21, 0.14), transparent 48%)",
        }}
      >
        <div
          style={{
            color: "#a1a8b5",
            fontSize: 28,
            marginBottom: 20,
            letterSpacing: "0.02em",
          }}
        >
          Decision Intelligence @ Workday · San Francisco
        </div>
        <div
          style={{
            color: "#ffffff",
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          Ethan Smith
        </div>
        <div
          style={{
            color: "#d4d8e0",
            fontSize: 34,
            marginTop: 22,
            maxWidth: 960,
          }}
        >
          Full-Stack Software Engineer building AI agents at Workday, plus four
          side projects for travel, transit, and live shows.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: 48,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 11,
              backgroundColor: "#11131a",
              border: "1.5px solid rgba(255,255,255,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M11.5 6.5 H28.5 L25.8 11 H8.8 Z" fill="#f5f7fa" />
              <path
                d="M8.8 13.75 H23.5 L20.8 18.25 H6.1 Z"
                fill="#f5f7fa"
                fillOpacity={0.74}
              />
              <path
                d="M6.1 21 H25.5 L22.8 25.5 H3.4 Z"
                fill="#f5f7fa"
                fillOpacity={0.52}
              />
            </svg>
          </div>
          <div
            style={{
              color: "#a1a8b5",
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            ethanasm.me
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
