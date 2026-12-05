import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          backgroundColor: "#09090B",
          border: "2px solid #D8FF3E",
          borderRadius: "6px",
          color: "#D8FF3E",
          fontSize: 20,
          fontWeight: 900,
        }}
      >
        ?
      </div>
    ),
    {
      ...size,
    }
  );
}
