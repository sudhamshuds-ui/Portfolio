import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171717",
          color: "#f4f3f2",
          borderRadius: "7px",
          fontFamily: "Georgia, serif",
          fontSize: 20,
          fontStyle: "italic",
        }}
      >
        S
      </div>
    ),
    size
  );
}
