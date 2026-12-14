import Image from "next/image";
import dark from "@/public/brand/ELIWAIT-Technologies-primary-dark.svg";
import light from "@/public/brand/ELIWAIT-Technologies-primary-light.svg";

// Primary logo (docs/Design.md). "dark" tone = Ink logo for light backgrounds; "light" tone = white logo
// for dark backgrounds. 36 px tall makes it 128 px wide, above the brand's 120 px minimum.
// alt is empty because every use sits inside a link or next to text that already names the company.
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return <Image src={tone === "light" ? dark : light} alt="" height={36} width={128} loading="eager" />;
}
