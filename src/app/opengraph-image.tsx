import { ImageResponse } from "next/og";

export const alt = "Oorjitha Bhimavarapu — Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const dots = Array.from({ length: 140 }, (_, i) => {
    const a = i * 2.399;
    const r = 6 * Math.sqrt(i) * 3.2;
    return { x: 860 + Math.cos(a) * r, y: 300 + Math.sin(a) * r * 0.8, s: 3 + (i % 5) };
  });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#1c1e1b", color: "#f2efe6", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, position: "relative" }}>
        {dots.map((d, i) => (
          <div key={i} style={{ position: "absolute", left: d.x, top: d.y, width: d.s, height: d.s, borderRadius: 99, background: i % 9 === 0 ? "#c3a47a" : "#f2efe6", opacity: 0.7 }} />
        ))}
        <div style={{ fontSize: 22, letterSpacing: 4, color: "#c3a47a", textTransform: "uppercase" }}>Software · Data · Embedded</div>
        <div style={{ fontSize: 112, fontStyle: "italic", lineHeight: 1, marginTop: 16 }}>Oorjitha</div>
        <div style={{ fontSize: 88, lineHeight: 1, marginLeft: 90 }}>Bhimavarapu</div>
      </div>
    ),
    size
  );
}
