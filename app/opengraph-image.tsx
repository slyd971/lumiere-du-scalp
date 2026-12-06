import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const logoBuffer = readFileSync(join(process.cwd(), "public", "assets", "logo-full.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  const logoHeight = 470;
  const logoWidth = (logoHeight * brand.logo.width) / brand.logo.height;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FBF5EC",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={logoWidth} height={logoHeight} alt={brand.name} />
      </div>
    ),
    { ...size }
  );
}
