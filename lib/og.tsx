import { ImageResponse } from "next/og";
import { company } from "@/content/company";
import { MARK_VIEWBOX, Q_SWOOSH, Q_TAIL } from "@/components/site/logo-paths";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Blueprint-style 1200×630 OpenGraph card. */
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const grid = "rgba(148,163,196,0.07)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#060A14",
          backgroundImage: `linear-gradient(to right, ${grid} 1px, transparent 1px), linear-gradient(to bottom, ${grid} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          color: "#E8ECF4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox={MARK_VIEWBOX}>
            <path d={Q_SWOOSH} fill="#BF0A30" fillRule="evenodd" />
            <polygon points={Q_TAIL} fill="#E8ECF4" />
          </svg>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#9AA6BD" }}>QUANTIX GLOBAL</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#F5506A" }}>{eyebrow.toUpperCase()}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 68, lineHeight: 1.05, letterSpacing: -2, fontWeight: 600, maxWidth: 980 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#7F8BA4", borderTop: "1px solid #2A3753", paddingTop: 24 }}>
          <div style={{ display: "flex" }}>quantix.global</div>
          <div style={{ display: "flex" }}>
            {company.address.city} · {company.coordinates}
          </div>
        </div>
      </div>
    ),
    ogSize
  );
}
