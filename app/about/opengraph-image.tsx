import { aboutPage } from "@/content/about";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/about"].title;

export default function Image() {
  return shareImage(aboutPage.heading);
}
