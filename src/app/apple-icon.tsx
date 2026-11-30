import { ImageResponse } from "next/og";
import { Monogram, loadBrandFonts } from "@/lib/og";

// Ícone da tela inicial do iOS (o próprio iOS arredonda os cantos).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<Monogram size={size.width} radius={0} />, {
    ...size,
    fonts: loadBrandFonts(),
  });
}
