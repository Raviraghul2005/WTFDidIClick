import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export async function createSocialCardImage(): Promise<ImageResponse> {
  const leoBuffer = await readFile(
    join(process.cwd(), "public", "images", "leo-reaction.jpg")
  );
  const leoDataUri = `data:image/jpeg;base64,${leoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#09090B",
          color: "#F4F1EA",
          padding: "56px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "440px",
            width: "600px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              fontWeight: 700,
              color: "#D8FF3E",
              letterSpacing: "-0.01em",
            }}
          >
            WTFDidIClick
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#F4F1EA",
              }}
            >
              You clicked. We don&apos;t know why either.
            </div>
            <div
              style={{
                fontSize: "26px",
                lineHeight: 1.4,
                color: "#9C988F",
              }}
            >
              There is literally nothing on this website.
            </div>
          </div>

          <div
            style={{
              display: "flex",
            }}
          >
            <div
              style={{
                backgroundColor: "#D8FF3E",
                color: "#09090B",
                padding: "14px 30px",
                borderRadius: "999px",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              Do not click
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: "10px",
            borderRadius: "28px",
            backgroundColor: "#121216",
            border: "2px solid #27272A",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leoDataUri}
            alt="Leonardo DiCaprio laughing"
            width={420}
            height={420}
            style={{
              width: "420px",
              height: "420px",
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
