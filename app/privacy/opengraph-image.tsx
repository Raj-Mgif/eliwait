import { privacy } from "@/content/legal";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/privacy"].title;

export default function Image() {
  return shareImage(privacy.title);
}
