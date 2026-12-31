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
            color: "#71717a",
            fontSize: 26,
            marginTop: 48,
          }}
        >
          ethanasm.me
        </div>
      </div>
    ),
    { ...size }
  );
}
