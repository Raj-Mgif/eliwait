import type { PagePath } from "@/content/seo";
import { structuredData } from "@/lib/seo";

// "<" is escaped so text in the data can never close the script tag.
export function JsonLd({ path }: { path: PagePath }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(path)).replace(/</g, "\\u003c") }}
    />
  );
}
