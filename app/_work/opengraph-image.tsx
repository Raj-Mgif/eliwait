import { seo } from "@/content/seo";
import { workHero } from "@/content/work";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/work"].title;

export default function Image() {
  return shareImage(workHero.heading);
}
