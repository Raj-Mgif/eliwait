import { industriesPage } from "@/content/industries";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/industries"].title;

export default function Image() {
  return shareImage(industriesPage.heading);
}
