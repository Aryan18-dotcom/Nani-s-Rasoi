import { ImageResponse } from "next/og";
import { config } from "@/lib/config";

export const alt = `${config.business.name} - ${config.business.tagline}`;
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
          alignItems: "center",
          justifyContent: "center",
          background: "#EAE1D3",
          color: "#40352D",
          border: "18px solid #F5F0E6",
        }}
      >
        <div style={{ width: 120, height: 120, borderRadius: 60, background: "#B87555", display: "flex" }} />
        <div style={{ fontSize: 96, fontWeight: 700, color: "#9A5E43", marginTop: 8 }}>{config.business.name}</div>
        <div style={{ fontSize: 38, marginTop: 16 }}>{config.business.tagline}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#7F8167" }}>
          Homemade sweets &amp; tiffin · {config.location.area}, {config.location.city}
        </div>
      </div>
    ),
    size
  );
}
