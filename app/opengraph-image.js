import { ImageResponse } from "next/og";

export const alt = "Nitish Kumar Sah — AI + Backend Engineer";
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
          padding: "0 90px",
          background: "linear-gradient(135deg, #0a0e1a 0%, #111727 100%)",
          color: "#e6e9f2",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#5ad1e6", marginBottom: 24 }}>● open to AI / ML roles</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>Nitish Kumar Sah</div>
        <div style={{ display: "flex", fontSize: 40, color: "#7c8cff", marginTop: 14 }}>AI + Backend Engineer</div>
        <div style={{ display: "flex", fontSize: 28, color: "#8892ab", marginTop: 36 }}>
          S.E.C.T.R.A · NorthStar · FoodOps.AI · LawBuddy
        </div>
      </div>
    ),
    size
  );
}
