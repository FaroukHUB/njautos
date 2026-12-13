import { ImageResponse } from "next/og";

export const alt = "NJ Autos — enlèvement d'épave gratuit, dépannage et remorquage 24h/24 en Île-de-France";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage générée au build. */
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
          padding: 80,
          background: "#ffffff",
          color: "#0c0c0d",
          borderTop: "18px solid #d10f12",
        }}
      >
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, fontStyle: "italic" }}>
          NJ<span style={{ color: "#d10f12", marginLeft: 22 }}>AUTOS</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 46, lineHeight: 1.2, maxWidth: 1000 }}>
          Enlèvement d&apos;épave gratuit, dépannage et remorquage en Île-de-France
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 32 }}>
          <span style={{ background: "#ffcf1a", padding: "8px 18px", borderRadius: 12, fontWeight: 700 }}>24h/24 · 7j/7</span>
          <span style={{ marginLeft: 24, color: "#606068", paddingTop: 8 }}>07 65 87 87 63 · Les Mureaux (78)</span>
        </div>
      </div>
    ),
    size,
  );
}
