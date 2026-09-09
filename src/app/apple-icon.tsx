import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B1220",
          borderRadius: 40,
        }}
      >
        <svg width="110" height="110" viewBox="0 0 40 40" fill="none">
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
      </div>
    ),
    { ...size }
  );
}
