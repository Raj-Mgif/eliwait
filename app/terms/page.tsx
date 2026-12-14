import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return (
    <>
      <JsonLd path="/terms" />
      <LegalPage {...terms} />
    </>
  );
}
