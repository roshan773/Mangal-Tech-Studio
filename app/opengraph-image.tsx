import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mangala Tech Studio - From Simple to Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#07201A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "60px",
          border: "12px solid #0B2E23",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#0B2E23",
              border: "2px solid #F4EEE1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F4EEE1",
              fontSize: "36px",
              fontWeight: "bold",
            }}
          >
            M
          </div>
          <span
            style={{
              fontSize: "44px",
              color: "#F4EEE1",
              fontWeight: "bold",
            }}
          >
            Mangala Tech Studio<span style={{ color: "#F28C28" }}>.</span>
          </span>
        </div>
        <div
          style={{
            fontSize: "64px",
            color: "#F4EEE1",
            fontWeight: 800,
            textAlign: "center",
            marginBottom: "16px",
          }}
        >
          From Simple to <span style={{ color: "#F28C28", fontStyle: "italic" }}>Studio.</span>
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "rgba(244, 238, 225, 0.75)",
            textAlign: "center",
            maxWidth: "800px",
          }}
        >
          AI Product Photography Service for Indian Sellers &bull; Amazon, Flipkart, Meesho & Instagram
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
