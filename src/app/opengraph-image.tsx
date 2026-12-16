import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { brandMarkDataUri } from "@/lib/brand";

export const alt = `${site.name}: ${site.category}`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #001A3D 0%, #06295A 60%, #0A4FA8 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brandMarkDataUri({ nucleus: "#FFFFFF", gap: "#03214A" })} width={96} height={76} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
              Quantum<span style={{ color: "#0A7CFF" }}>Path</span>
            </div>
            <div style={{ fontSize: 16, letterSpacing: 7, opacity: 0.7, marginTop: 4 }}>DIGITAL SOLUTIONS</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
            {site.category}
          </div>
          <div style={{ fontSize: 26, opacity: 0.8, marginTop: 24 }}>
            Web and mobile applications · Generative AI · Cloud · Cybersecurity · Managed IT
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, opacity: 0.75 }}>
          <span>{site.statement}</span>
          <span>{new URL(site.url).hostname}</span>
        </div>
      </div>
    ),
    size
  );
}
