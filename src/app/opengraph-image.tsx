import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "#0B1220",
          color: "#ffffff",
        }}
      >
        <svg width="72" height="72" viewBox="0 0 40 40" fill="none">
          <path
            d="M28 10.5A14 14 0 1 0 28 29.5"
            stroke="#0F9D78"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <circle cx="28" cy="10.5" r="2.6" fill="#0F9D78" />
          <circle cx="28" cy="29.5" r="2.6" fill="#0F9D78" />
          <circle cx="6.1" cy="20" r="2.6" fill="#0F9D78" />
        </svg>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, marginTop: 32 }}>
          Cirq<span style={{ color: "#0F9D78" }}>Forge</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 16, color: "rgba(255,255,255,0.75)" }}>
          {site.descriptor}
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 12, color: "#0F9D78" }}>
          {site.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
