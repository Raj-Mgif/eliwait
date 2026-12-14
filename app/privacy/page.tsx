import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd path="/privacy" />
      <LegalPage {...privacy} />
    </>
  );
}
