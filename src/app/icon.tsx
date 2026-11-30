import { ImageResponse } from "next/og";
import { Monogram, loadBrandFonts } from "@/lib/og";

// Favicon "BC" no estilo Soft Arcade (gerado no build).
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<Monogram size={size.width} radius={8} />, {
    ...size,
    fonts: loadBrandFonts(),
  });
}
