import { ImageResponse } from "next/og";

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
          background: "#1F4D3A",
          color: "#F7F6F2",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 8,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            <span>Tehzib Fitness</span>
            <span style={{ color: "#D9792B" }}>Hub</span>
          </div>
          <div
            style={{
              background: "#FBE9DA",
              color: "#9A4C10",
              fontSize: 18,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            ISSA &amp; NESTA Certified
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#FFFFFF",
              maxWidth: 960,
            }}
          >
            Strength training for everyday people.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#CFE0D6",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Customized home &amp; gym workouts + everyday family meals. 800+ clients coached online across BD, UK, USA, Canada &amp; Australia.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(207, 224, 214, 0.25)",
            paddingTop: 24,
            fontSize: 22,
            color: "#CFE0D6",
          }}
        >
          <div>tehzibfitnesshub.com</div>
          <div style={{ color: "#FBE9DA", fontWeight: 700 }}>
            Real Coaching. Real Results.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
