import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/svg/LogoMark";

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
        <LogoMark size={72} color="#0F9D78" />
        <div style={{ display: "flex", gap: 16, fontSize: 72, fontWeight: 700, marginTop: 32 }}>
          Anvay<span style={{ color: "#0F9D78" }}>Electronics</span>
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
