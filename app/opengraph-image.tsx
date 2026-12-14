import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = `${SITE.name} — Motion Designer & Design Engineer`;
export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          background: "#f4f3f2",
          color: "#171717",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#575450",
            fontFamily: "sans-serif",
          }}
        >
          <span>{SITE.name}</span>
          <span>Sydney, Australia</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 940,
          }}
        >
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 400,
            }}
          >
            Creating motion systems, visual craft, and interactive builds.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#575450",
              fontFamily: "sans-serif",
            }}
          >
            Master of Design @ USYD ’28 · Designer @ Apparent · Prev. Reliance Jio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(23, 23, 23, 0.12)",
            paddingTop: 24,
            fontSize: 20,
            color: "#8a8680",
            fontFamily: "monospace",
          }}
        >
          <span>SUDHAMSHU.COM</span>
          <span>WORK · ARTIFACTS CANVAS</span>
        </div>
      </div>
    ),
    size
  );
}
