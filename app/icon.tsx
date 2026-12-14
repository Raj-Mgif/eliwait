import { ImageResponse } from "next/og";

// shortcut: a stand-in "e" until the favicon files from the logo suite arrive (docs/Setup.md); then
// delete this file and put favicon.ico, icon.png and apple-icon.png in app/.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#111111", borderRadius: 14, color: "#FF4D17", fontSize: 52, fontWeight: 700, paddingBottom: 8 }}>
        e
      </div>
    ),
    size,
  );
}
