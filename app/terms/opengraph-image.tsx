import { terms } from "@/content/legal";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/terms"].title;

export default function Image() {
  return shareImage(terms.title);
}
