import { hero } from "@/content/home";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/"].title;

export default function Image() {
  return shareImage(hero.heading);
}
