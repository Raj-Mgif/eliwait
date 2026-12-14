import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { business, contact } from "@/content/site";

// Share image, 1200x630, in the brand's "Soft" theme (docs/Design.md): Mist background, Ink text,
// one Signal Orange accent, and the primary logo for light backgrounds.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/poppins/files/poppins-latin-${weight}-normal.woff`));
// Read once at module scope, so the images can be built once at build time (Next.js docs: custom fonts).
const [medium, bold, logo] = await Promise.all([
  fontFile(500),
  fontFile(700),
  readFile(join(process.cwd(), "public/brand/ELIWAIT-Technologies-primary-light.svg"), "base64"),
]);

export function shareImage(heading: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#F5F1EB", fontFamily: "Poppins", color: "#111111" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={213} height={60} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 96, height: 10, borderRadius: 5, background: "#FF4D17", marginBottom: 36 }} />
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 }}>{heading}</div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 500, color: "#4A4A4A" }}>{`${business.name} · ${contact.location}`}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: medium, weight: 500, style: "normal" },
        { name: "Poppins", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
