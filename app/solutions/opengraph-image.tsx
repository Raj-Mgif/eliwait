import { solutionsPage } from "@/content/services";
import { seo } from "@/content/seo";
import { shareImage } from "@/lib/og";

export { contentType, size } from "@/lib/og";
export const alt = seo["/solutions"].title;

export default function Image() {
  return shareImage(solutionsPage.heading);
}
