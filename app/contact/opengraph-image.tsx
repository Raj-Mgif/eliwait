import { contactPage } from "@/content/contact";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/contact"].title;

export default function Image() {
  return shareImage(contactPage.heading);
}
