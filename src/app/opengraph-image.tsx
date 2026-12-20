import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.title}`;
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
          alignItems: "center",
          justifyContent: "center",
          background: "#cbbd9e",
        }}
      >
        <div
          style={{
            width: 1000,
            height: 480,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
            background: "#fbfaf6",
            backgroundImage:
              "linear-gradient(rgba(42,69,216,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(42,69,216,0.09) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            boxShadow: "0 24px 60px rgba(60,40,10,0.25)",
            transform: "rotate(-1.5deg)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, color: "#2a45d8" }}>{"hi, I'm"}</div>
            <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4, color: "#121317", lineHeight: 1 }}>{site.name}</div>
            <div style={{ width: 380, height: 5, background: "#2a45d8", marginTop: 14 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ fontSize: 34, color: "#3d3e45" }}>{site.title}</div>
            <div style={{ fontSize: 24, color: "#7d7a73" }}>{`${site.city}, India`}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
