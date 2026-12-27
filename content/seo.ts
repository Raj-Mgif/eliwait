import { business } from "./site";

// Search titles (under 60 characters) and descriptions (under 155), one per page. tests/seo.test.ts checks
// the lengths, counting the placeholder city as 11 characters.
// lastModified feeds the sitemap: update it when a page's content changes.
const city = business.city;

export const seo = {
  "/": {
    name: "Home",
    title: `Website Development Company in ${city} | ELIWAIT`,
    description: `Websites, app development, digital marketing and automation for growing businesses in ${city}. Get a free quote, no obligation.`,
    lastModified: "2026-12-27",
  },
  "/solutions": {
    name: "Solutions",
    title: "Web, App, Software & Marketing Services | ELIWAIT",
    description:
      "Website development, mobile apps, custom software, local SEO, WhatsApp automation and CRM for small and medium businesses. Get a free quote.",
    lastModified: "2026-12-27",
  },
  "/industries": {
    name: "Industries",
    title: "Salon, Dental & Restaurant Booking Systems | ELIWAIT",
    description:
      "Websites, apps, booking systems and marketing for salons, dental clinics and restaurants. Also for gyms, retail and other local businesses.",
    lastModified: "2026-12-27",
  },
  "/work": {
    name: "Our work",
    title: "Our Work: Apps & Digital Products | ELIWAIT",
    description:
      "See the digital products and technology solutions ELIWAIT Technologies has designed and developed, including Splitmate, a shared expenses app.",
    lastModified: "2026-12-27",
  },
  "/about": {
    name: "About",
    title: `About ELIWAIT Technologies, ${city}`,
    description: `ELIWAIT Technologies is a full-service digital solutions company in ${city}: websites, apps, software, marketing and automation.`,
    lastModified: "2026-12-27",
  },
  "/contact": {
    name: "Contact",
    title: `Free Quote & Consultation in ${city} | ELIWAIT`,
    description: `Get a free quote and consultation for your website, app, marketing or business automation in ${city}. We reply on WhatsApp.`,
    lastModified: "2026-12-27",
  },
  "/privacy": {
    name: "Privacy Policy",
    title: "Privacy Policy | ELIWAIT Technologies",
    description: "How ELIWAIT Technologies uses the details you send through the consultation form and WhatsApp.",
    lastModified: "2026-12-27",
  },
  "/terms": {
    name: "Terms of Use",
    title: "Terms of Use | ELIWAIT Technologies",
    description: "Terms of use for the ELIWAIT Technologies website.",
    lastModified: "2026-12-27",
  },
} as const;

export type PagePath = keyof typeof seo;
