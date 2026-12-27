import type { Metadata } from "next";
import { faq } from "@/content/faq";
import { seo, type PagePath } from "@/content/seo";
import { services } from "@/content/services";
import { business, contact, siteDomain, socialProfiles } from "@/content/site";

// On Vercel every build (previews too) points canonicals at the real domain, so Google never indexes
// eliwait.vercel.app. NEXT_PUBLIC_SITE_URL overrides it; local builds use localhost.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL ? siteDomain : "http://localhost:3000")).replace(/\/$/, "");

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = seo[path];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: business.name, locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const orgId = `${siteUrl}/#organization`;
const provider = { "@type": "Organization", "@id": orgId, name: business.name, url: siteUrl };
const area = { "@type": "City", name: business.city };

function breadcrumb(path: PagePath) {
  const trail: PagePath[] = path === "/" ? ["/"] : ["/", path];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: seo[p].name, item: `${siteUrl}${p === "/" ? "" : p}` })),
  };
}

// No address, ratings or reviews: none are confirmed (docs/Agent.md rule 5).
function homeNodes() {
  return [
    { ...provider, logo: `${siteUrl}/brand/ELIWAIT-Technologies-primary-light.svg`, description: seo["/"].description, ...(socialProfiles.length ? { sameAs: socialProfiles.map((p) => p.href) } : {}) },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#localbusiness`,
      name: business.name,
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      telephone: contact.whatsappDisplay,
      address: { "@type": "PostalAddress", addressLocality: business.city, addressCountry: "IN" },
      areaServed: area,
      parentOrganization: { "@id": orgId },
      ...(socialProfiles.length ? { sameAs: socialProfiles.map((p) => p.href) } : {}),
    },
  ];
}

const serviceNodes = () =>
  services.map((s) => ({
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: s.pageSummary,
    url: `${siteUrl}/solutions#${s.id}`,
    provider,
    areaServed: area,
  }));

const faqNode = () => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});

// Every page gets its breadcrumb; Home, Solutions and Contact add their own entries.
export function structuredData(path: PagePath) {
  const extra = path === "/" ? homeNodes() : path === "/solutions" ? serviceNodes() : path === "/contact" ? [faqNode()] : [];
  return { "@context": "https://schema.org", "@graph": [...extra, breadcrumb(path)] };
}
